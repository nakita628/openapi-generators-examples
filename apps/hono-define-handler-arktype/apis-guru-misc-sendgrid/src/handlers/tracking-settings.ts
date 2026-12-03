import { Hono } from 'hono'
import {
  getTrackingSettingsHandler,
  getTrackingSettingsClickHandler,
  patchTrackingSettingsClickHandler,
  getTrackingSettingsGoogleAnalyticsHandler,
  patchTrackingSettingsGoogleAnalyticsHandler,
  getTrackingSettingsOpenHandler,
  patchTrackingSettingsOpenHandler,
  getTrackingSettingsSubscriptionHandler,
  patchTrackingSettingsSubscriptionHandler,
} from '../routes'

export const trackingSettingsHandler = new Hono()
  .get(
    '/tracking_settings',
    getTrackingSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking_settings/click',
    getTrackingSettingsClickHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking_settings/click',
    patchTrackingSettingsClickHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking_settings/google_analytics',
    getTrackingSettingsGoogleAnalyticsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking_settings/google_analytics',
    patchTrackingSettingsGoogleAnalyticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking_settings/open',
    getTrackingSettingsOpenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking_settings/open',
    patchTrackingSettingsOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking_settings/subscription',
    getTrackingSettingsSubscriptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking_settings/subscription',
    patchTrackingSettingsSubscriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
