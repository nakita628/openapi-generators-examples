import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListAvailableSolutionStacksResultMessageSchema } from '../components'

export const actionListAvailableSolutionStacksHandler = new Hono()
  .get(
    '/#Action=ListAvailableSolutionStacks',
    describeRoute({
      operationId: 'GET_ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListAvailableSolutionStacksResultMessageSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'ListAvailableSolutionStacks'", Version: "'2010-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListAvailableSolutionStacks',
    describeRoute({
      operationId: 'POST_ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListAvailableSolutionStacksResultMessageSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'ListAvailableSolutionStacks'", Version: "'2010-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
