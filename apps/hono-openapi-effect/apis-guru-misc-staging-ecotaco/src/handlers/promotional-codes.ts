import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    describeRoute({
      description: '',
      operationId: 'Get all promotional codes for user',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      promotional_code: {
                        code: 'PROMOCODE',
                        created_at: '2014-07-02T17:38:42+02:00',
                        end_date: '2099-01-31T00:00:00+01:00',
                        id: 4,
                        label: 'Parrainage chauffeur',
                        promotional_type: 'pourcent',
                        start_date: '2012-11-01T00:00:00+01:00',
                        status: 'notused',
                        value: 10,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all promotional codes for user',
      tags: ['Promotional Codes'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'accept-language': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_codes',
    describeRoute({
      description: '',
      operationId: 'Add a promotional code',
      responses: { '201': { description: 'Created', headers: {} } },
      summary: 'Add a promotional code',
      tags: ['Promotional Codes'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
