import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name]': z
          .uuid()
          .meta({ examples: ['My Test Group'] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    validator(
      'json',
      z.object({
        private_wireless_gateway_id: z
          .uuid()
          .meta({
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
