import { Elysia, t } from 'elysia'
import { ActionUpdateavailabilityoptionsModel } from './model'

export const actionUpdateavailabilityoptions = new Elysia()
  .get('/#Action=UpdateAvailabilityOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateavailabilityoptionsModel.GET_UpdateAvailabilityOptionsQuery,
    headers: ActionUpdateavailabilityoptionsModel.GET_UpdateAvailabilityOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_UpdateAvailabilityOptions',
    },
  })
  .post('/#Action=UpdateAvailabilityOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateavailabilityoptionsModel.POST_UpdateAvailabilityOptionsQuery,
    headers: ActionUpdateavailabilityoptionsModel.POST_UpdateAvailabilityOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_UpdateAvailabilityOptions',
    },
  })
