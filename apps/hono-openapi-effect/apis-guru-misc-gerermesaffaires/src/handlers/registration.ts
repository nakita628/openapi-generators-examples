import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RegistrationResponse } from '../components'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    describeRoute({
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      responses: { '200': RegistrationResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Code: Schema.String.annotate({ jsonSchemaExamples: ['HFIHA'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    describeRoute({
      description: 'complete the invitation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Private: Schema.optionalKey(
                      Schema.Struct({
                        FolderId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['POJFA987EA'] }),
                        ),
                        SpaceId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Id of the private space and the contract folder',
        },
      },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
          Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
