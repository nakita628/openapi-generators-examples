import { Elysia, t } from 'elysia'
import { ActionDeleteconfigurationsettrackingoptionsModel } from './model'

export const actionDeleteconfigurationsettrackingoptions = new Elysia()
  .get('/#Action=DeleteConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeleteconfigurationsettrackingoptionsModel.GET_DeleteConfigurationSetTrackingOptionsQuery,
    headers:
      ActionDeleteconfigurationsettrackingoptionsModel.GET_DeleteConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an association between a configuration set and a custom domain for open and click event tracking.</p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p> <note> <p>Deleting this kind of association will result in emails sent using the specified configuration set to capture open and click events using the standard, Amazon SES-operated domains.</p> </note>',
      operationId: 'GET_DeleteConfigurationSetTrackingOptions',
    },
  })
  .post('/#Action=DeleteConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeleteconfigurationsettrackingoptionsModel.POST_DeleteConfigurationSetTrackingOptionsQuery,
    headers:
      ActionDeleteconfigurationsettrackingoptionsModel.POST_DeleteConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an association between a configuration set and a custom domain for open and click event tracking.</p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p> <note> <p>Deleting this kind of association will result in emails sent using the specified configuration set to capture open and click events using the standard, Amazon SES-operated domains.</p> </note>',
      operationId: 'POST_DeleteConfigurationSetTrackingOptions',
    },
  })
