import { Elysia, t } from 'elysia'
import { CustomRedirectDomainSchema } from '../../components/schemas'
import { ActionUpdateconfigurationsettrackingoptionsModel } from './model'

export const actionUpdateconfigurationsettrackingoptions = new Elysia()
  .model({ CustomRedirectDomain: CustomRedirectDomainSchema })
  .get('/#Action=UpdateConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsettrackingoptionsModel.GET_UpdateConfigurationSetTrackingOptionsQuery,
    headers:
      ActionUpdateconfigurationsettrackingoptionsModel.GET_UpdateConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_UpdateConfigurationSetTrackingOptions',
    },
  })
  .post('/#Action=UpdateConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsettrackingoptionsModel.POST_UpdateConfigurationSetTrackingOptionsQuery,
    headers:
      ActionUpdateconfigurationsettrackingoptionsModel.POST_UpdateConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_UpdateConfigurationSetTrackingOptions',
    },
  })
