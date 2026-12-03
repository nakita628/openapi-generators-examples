import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribehostreservationofferingsModel } from './model'

export const actionDescribehostreservationofferings = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeHostReservationOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostreservationofferingsModel.GET_DescribeHostReservationOfferingsQuery,
    headers:
      ActionDescribehostreservationofferingsModel.GET_DescribeHostReservationOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Dedicated Host reservations that are available to purchase.</p> <p>The results describe all of the Dedicated Host reservation offerings, including offerings that might not match the instance family and Region of your Dedicated Hosts. When purchasing an offering, ensure that the instance family and Region of the offering matches that of the Dedicated Hosts with which it is to be associated. For more information about supported instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html">Dedicated Hosts</a> in the <i>Amazon EC2 User Guide</i>. </p>',
      operationId: 'GET_DescribeHostReservationOfferings',
    },
  })
  .post('/#Action=DescribeHostReservationOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostreservationofferingsModel.POST_DescribeHostReservationOfferingsQuery,
    headers:
      ActionDescribehostreservationofferingsModel.POST_DescribeHostReservationOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Dedicated Host reservations that are available to purchase.</p> <p>The results describe all of the Dedicated Host reservation offerings, including offerings that might not match the instance family and Region of your Dedicated Hosts. When purchasing an offering, ensure that the instance family and Region of the offering matches that of the Dedicated Hosts with which it is to be associated. For more information about supported instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html">Dedicated Hosts</a> in the <i>Amazon EC2 User Guide</i>. </p>',
      operationId: 'POST_DescribeHostReservationOfferings',
    },
  })
