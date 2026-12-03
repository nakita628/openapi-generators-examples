import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ExceptionSchema, PartySchema, PartyAttorneyAssociationsSchema } from '../components'

export const partyHandler = new Hono()
  .get(
    '/party/:partyId',
    describeRoute({
      description: 'Retrieve the party with the specified partyId value.',
      operationId: 'getPartyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllPartiesForACase: { $ref: '#/components/examples/CaseApiPartyResponse' },
              },
              schema: resolver(PartySchema),
            },
          },
          description: 'The request is recieved.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedPartyIdIsInvalid: { $ref: '#/components/examples/FailureInvalidPartyId' },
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
      summary: 'Gets details for a requested Party ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', z.object({ partyId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/party/:partyId/associatedAttorneys',
    describeRoute({
      description: 'Retrieve the attorneys in the case with the specified partyId value.',
      operationId: 'getPartyAssociatedAttorneys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AttorneyAssociationsForAParty: {
                  $ref: '#/components/examples/CaseApiAttorneyAssociatedForPartyResponse',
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
                RequestedPartyIdIsInvalid: { $ref: '#/components/examples/FailureInvalidPartyId' },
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
      summary: 'Gets Associated Attorney details for a requested Party ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', z.object({ partyId: z.string().length(18) })),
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
