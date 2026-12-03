import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.object({ 'filter[tag]': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    sValidator('query', v.object({ 'filter[tag]': v.string() })),
    sValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/network_preferences/sim_cards',
    sValidator(
      'json',
      v.partial(
        v.object({
          mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesRequestSchema,
          sim_card_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actions/register/sim_cards', sValidator('json', SIMCardRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/actions/:action/telephony_credentials',
    sValidator('param', v.object({ action: v.picklist(['activate', 'deactivate']) })),
    sValidator('query', v.object({ 'filter[tag]': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
