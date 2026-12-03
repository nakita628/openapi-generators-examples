import { Elysia } from 'elysia'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../../components/schemas'
import { TrackingSettingsModel } from './model'

export const trackingSettings = new Elysia()
  .model({
    ClickTracking: ClickTrackingSchema,
    GoogleAnalyticsSettings: GoogleAnalyticsSettingsSchema,
    SubscriptionTrackingSettings: SubscriptionTrackingSettingsSchema,
  })
  .get('/tracking_settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.GET_tracking_settingsHeaders,
    response: { 200: TrackingSettingsModel.GET_tracking_settingsResponse200 },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Tracking Settings',
      description:
        '**This endpoint allows you to retrieve a list of all tracking settings on your account.**',
      operationId: 'GET_tracking_settings',
      security: [{ Authorization: [] }],
    },
  })
  .get('/tracking_settings/click', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.GETTrackingSettingsClickHeaders,
    response: { 200: 'ClickTracking' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Click Track Settings',
      description:
        '**This endpoint allows you to retrieve your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
      operationId: 'GET_tracking_settings-click',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/tracking_settings/click', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.PATCHTrackingSettingsClickHeaders,
    body: TrackingSettingsModel.PATCHTrackingSettingsClickBody,
    response: { 200: 'ClickTracking' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Update Click Tracking Settings',
      description:
        '**This endpoint allows you to enable or disable your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
      operationId: 'PATCH_tracking_settings-click',
      security: [{ Authorization: [] }],
    },
  })
  .get('/tracking_settings/google_analytics', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.GETTrackingSettingsGoogleAnalyticsHeaders,
    response: { 200: 'GoogleAnalyticsSettings' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Google Analytics Settings',
      description:
        '**This endpoint allows you to retrieve your current setting for Google Analytics.**\n\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
      operationId: 'GET_tracking_settings-google_analytics',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/tracking_settings/google_analytics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.PATCHTrackingSettingsGoogleAnalyticsHeaders,
    body: 'GoogleAnalyticsSettings',
    response: { 200: 'GoogleAnalyticsSettings' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Update Google Analytics Settings',
      description:
        '**This endpoint allows you to update your current setting for Google Analytics.**\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
      operationId: 'PATCH_tracking_settings-google_analytics',
      security: [{ Authorization: [] }],
    },
  })
  .get('/tracking_settings/open', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.GETTrackingSettingsOpenHeaders,
    response: { 200: TrackingSettingsModel.GETTrackingSettingsOpenResponse200 },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Get Open Tracking Settings',
      description:
        '**This endpoint allows you to retrieve your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
      operationId: 'GET_tracking_settings-open',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/tracking_settings/open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.PATCHTrackingSettingsOpenHeaders,
    body: TrackingSettingsModel.PATCHTrackingSettingsOpenBody,
    response: { 200: TrackingSettingsModel.PATCHTrackingSettingsOpenResponse200 },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Update Open Tracking Settings',
      description:
        '**This endpoint allows you to update your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
      operationId: 'PATCH_tracking_settings-open',
      security: [{ Authorization: [] }],
    },
  })
  .get('/tracking_settings/subscription', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.GETTrackingSettingsSubscriptionHeaders,
    response: { 200: 'SubscriptionTrackingSettings' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Retrieve Subscription Tracking Settings',
      description:
        '**This endpoint allows you to retrieve your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
      operationId: 'GET_tracking_settings-subscription',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/tracking_settings/subscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrackingSettingsModel.PATCHTrackingSettingsSubscriptionHeaders,
    body: 'SubscriptionTrackingSettings',
    response: { 200: 'SubscriptionTrackingSettings' },
    detail: {
      tags: ['Settings - Tracking'],
      summary: 'Update Subscription Tracking Settings',
      description:
        '**This endpoint allows you to update your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
      operationId: 'PATCH_tracking_settings-subscription',
      security: [{ Authorization: [] }],
    },
  })
