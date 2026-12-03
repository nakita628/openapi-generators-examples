import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BulkCredentialRequestSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardRegistrationSchema,
} from '../components'

export const actionsHandler = new Hono()
  .post(
    '/actions/bulk/telephony_credentials',
    sValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/bulk/telephony_credentials',
    sValidator('query', type({ 'filter[tag]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    sValidator('query', type({ 'filter[tag]': 'string' })),
    sValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/network_preferences/sim_cards',
    sValidator(
      'json',
      type({
        'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesRequestSchema,
        'sim_card_ids?': 'string.uuid[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actions/register/sim_cards', sValidator('json', SIMCardRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/actions/:action/telephony_credentials',
    sValidator('param', type({ action: "'activate' | 'deactivate'" })),
    sValidator('query', type({ 'filter[tag]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
