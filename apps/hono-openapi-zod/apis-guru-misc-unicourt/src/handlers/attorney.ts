import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AttorneySchema, ExceptionSchema, PartyAttorneyAssociationsSchema } from '../components'

export const attorneyHandler = new Hono()
  .get(
    '/attorney/:attorneyId',
    describeRoute({
      description: 'Retrieve the attorney with the specified attorneyId value.',
      operationId: 'getAttorneyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllAttorneysForACase: { $ref: '#/components/examples/CaseApiAttorneyResponse' },
              },
              schema: resolver(AttorneySchema),
            },
          },
          description: 'The request is recieved.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedAttorneyIdIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidAttorneyId',
                },
              },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets details for a requested Attorney ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', z.object({ attorneyId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attorney/:attorneyId/associatedParties',
    describeRoute({
      description:
        'Retrieve the parties represented by the attorney with the specified attorneyId value.',
      operationId: 'getAttorneyAssociatedParties',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                PartyAssociationsForAAttorney: {
                  $ref: '#/components/examples/CaseApipartyAssociationForAttorneyResponse',
                },
              },
              schema: resolver(PartyAttorneyAssociationsSchema),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedAttorneyIdIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidAttorneyId',
                },
              },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Associated Party details for a requested Attorney ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      z.object({
        attorneyId: z
          .string()
          .length(18)
          .meta({ examples: ['ATTYgu01be2e4de654'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
