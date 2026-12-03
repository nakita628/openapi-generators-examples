import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoogleAnalyticsSettingsSchema, SubscriptionTrackingSettingsSchema } from '../components'

export const trackingSettingsHandler = new Hono()
  .get('/tracking_settings', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tracking_settings/click',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_settings/click',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('The setting you want to use for click tracking.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/google_analytics',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_settings/google_analytics',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', GoogleAnalyticsSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/open',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_settings/open',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'The new status that you want to set for open tracking.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/subscription',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_settings/subscription',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SubscriptionTrackingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
