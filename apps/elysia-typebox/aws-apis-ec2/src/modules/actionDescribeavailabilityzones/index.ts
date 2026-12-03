import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeavailabilityzonesModel } from './model'

export const actionDescribeavailabilityzones = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeAvailabilityZones', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeavailabilityzonesModel.GET_DescribeAvailabilityZonesQuery,
    headers: ActionDescribeavailabilityzonesModel.GET_DescribeAvailabilityZonesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you. If there is an event impacting a zone, you can use this request to view the state and any provided messages for that zone.</p> <p>For more information about Availability Zones, Local Zones, and Wavelength Zones, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html">Regions and zones</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeAvailabilityZones',
    },
  })
  .post('/#Action=DescribeAvailabilityZones', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeavailabilityzonesModel.POST_DescribeAvailabilityZonesQuery,
    headers: ActionDescribeavailabilityzonesModel.POST_DescribeAvailabilityZonesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you. If there is an event impacting a zone, you can use this request to view the state and any provided messages for that zone.</p> <p>For more information about Availability Zones, Local Zones, and Wavelength Zones, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html">Regions and zones</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeAvailabilityZones',
    },
  })
