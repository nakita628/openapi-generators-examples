import { Elysia, t } from 'elysia'
import { CustomRedirectDomainSchema } from '../../components/schemas'
import { ActionCreateconfigurationsettrackingoptionsModel } from './model'

export const actionCreateconfigurationsettrackingoptions = new Elysia()
  .model({ CustomRedirectDomain: CustomRedirectDomainSchema })
  .get('/#Action=CreateConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreateconfigurationsettrackingoptionsModel.GET_CreateConfigurationSetTrackingOptionsQuery,
    headers:
      ActionCreateconfigurationsettrackingoptionsModel.GET_CreateConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_CreateConfigurationSetTrackingOptions',
    },
  })
  .post('/#Action=CreateConfigurationSetTrackingOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreateconfigurationsettrackingoptionsModel.POST_CreateConfigurationSetTrackingOptionsQuery,
    headers:
      ActionCreateconfigurationsettrackingoptionsModel.POST_CreateConfigurationSetTrackingOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an association between a configuration set and a custom domain for open and click event tracking. </p> <p>By default, images and links used for tracking open and click events are hosted on domains operated by Amazon SES. You can configure a subdomain of your own to handle these events. For information about using custom domains, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_CreateConfigurationSetTrackingOptions',
    },
  })
