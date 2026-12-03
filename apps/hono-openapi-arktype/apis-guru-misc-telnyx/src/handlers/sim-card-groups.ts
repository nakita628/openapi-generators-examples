import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SIMCardGroupCreateSchema,
  SIMCardGroupPatchSchema,
  CreateSimCardGroupResponseResponse,
  DeleteSimCardGroupResponseResponse,
  GenericErrorResponseResponse,
  GetAllSimCardGroupsResponseResponse,
  GetSimCardGroupResponseResponse,
  SIMCardGroupActionResponseResponse,
  UpdateSimCardGroupResponseResponse,
} from '../components'

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
    describeRoute({
      description: 'Get all SIM card groups belonging to the user that match the given filters.',
      operationId: 'SimCardGroupsGetAll',
      responses: {
        '200': GetAllSimCardGroupsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all SIM card groups',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name]?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups',
    describeRoute({
      description: 'Creates a new SIM card group object',
      operationId: 'SimCardGroupsPost',
      responses: {
        '200': CreateSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('json', SIMCardGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Returns the details regarding a specific SIM card group',
      operationId: 'SimCardGroupsGet',
      responses: { '200': GetSimCardGroupResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Permanently deletes a SIM card group',
      operationId: 'SimCardGroupDelete',
      responses: {
        '200': DeleteSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Updates a SIM card group',
      operationId: 'SimCardGroupUpdate',
      responses: {
        '200': UpdateSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', SIMCardGroupPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    describeRoute({
      description:
        "This action will asynchronously remove an existing Private Wireless Gateway definition from a SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic handled by Telnyx's default mobile network configuration.",
      operationId: 'RemoveSIMCardGroupPrivateWirelessGateway',
      responses: {
        '202': SIMCardGroupActionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Request Private Wireless Gateway removal from SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    describeRoute({
      description:
        "This action will asynchronously assign a provisioned Private Wireless Gateway to the SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic controlled by the associated Private Wireless Gateway. This operation will also imply that new SIM cards assigned to a group will inherit its network definitions. If it's moved to a different group that doesn't have a Private Wireless Gateway, it'll use Telnyx's default mobile network configuration.",
      operationId: 'SetSIMCardGroupPrivateWirelessGateway',
      responses: {
        '202': SIMCardGroupActionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Request Private Wireless Gateway assignment for SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        private_wireless_gateway_id: type('string.uuid').describe(
          'The identification of the related Private Wireless Gateway resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
