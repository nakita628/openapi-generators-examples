import { Elysia, t } from 'elysia'
import { ActionDescribeavailabilityoptionsModel } from './model'

export const actionDescribeavailabilityoptions = new Elysia()
  .get('/#Action=DescribeAvailabilityOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeavailabilityoptionsModel.GET_DescribeAvailabilityOptionsQuery,
    headers: ActionDescribeavailabilityoptionsModel.GET_DescribeAvailabilityOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeAvailabilityOptions',
    },
  })
  .post('/#Action=DescribeAvailabilityOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeavailabilityoptionsModel.POST_DescribeAvailabilityOptionsQuery,
    headers: ActionDescribeavailabilityoptionsModel.POST_DescribeAvailabilityOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeAvailabilityOptions',
    },
  })
