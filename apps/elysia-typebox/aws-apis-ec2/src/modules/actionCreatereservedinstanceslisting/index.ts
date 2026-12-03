import { Elysia, t } from 'elysia'
import {
  CurrencyCodeValuesSchema,
  DoubleSchema,
  LongSchema,
  PriceScheduleSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatereservedinstanceslistingModel } from './model'

export const actionCreatereservedinstanceslisting = new Elysia()
  .model({
    CurrencyCodeValues: CurrencyCodeValuesSchema,
    Double: DoubleSchema,
    Long: LongSchema,
    PriceScheduleSpecification: PriceScheduleSpecificationSchema,
  })
  .get('/#Action=CreateReservedInstancesListing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereservedinstanceslistingModel.GET_CreateReservedInstancesListingQuery,
    headers: ActionCreatereservedinstanceslistingModel.GET_CreateReservedInstancesListingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a list of your Standard Reserved Instances, you can use the <a>DescribeReservedInstances</a> operation.</p> <note> <p>Only Standard Reserved Instances can be sold in the Reserved Instance Marketplace. Convertible Reserved Instances cannot be sold.</p> </note> <p>The Reserved Instance Marketplace matches sellers who want to resell Standard Reserved Instance capacity that they no longer need with buyers who want to purchase additional capacity. Reserved Instances bought and sold through the Reserved Instance Marketplace work like any other Reserved Instances.</p> <p>To sell your Standard Reserved Instances, you must first register as a seller in the Reserved Instance Marketplace. After completing the registration process, you can create a Reserved Instance Marketplace listing of some or all of your Standard Reserved Instances, and specify the upfront price to receive for them. Your Standard Reserved Instance listings then become available for purchase. To view the details of your Standard Reserved Instance listing, you can use the <a>DescribeReservedInstancesListings</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_CreateReservedInstancesListing',
    },
  })
  .post('/#Action=CreateReservedInstancesListing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereservedinstanceslistingModel.POST_CreateReservedInstancesListingQuery,
    headers: ActionCreatereservedinstanceslistingModel.POST_CreateReservedInstancesListingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a list of your Standard Reserved Instances, you can use the <a>DescribeReservedInstances</a> operation.</p> <note> <p>Only Standard Reserved Instances can be sold in the Reserved Instance Marketplace. Convertible Reserved Instances cannot be sold.</p> </note> <p>The Reserved Instance Marketplace matches sellers who want to resell Standard Reserved Instance capacity that they no longer need with buyers who want to purchase additional capacity. Reserved Instances bought and sold through the Reserved Instance Marketplace work like any other Reserved Instances.</p> <p>To sell your Standard Reserved Instances, you must first register as a seller in the Reserved Instance Marketplace. After completing the registration process, you can create a Reserved Instance Marketplace listing of some or all of your Standard Reserved Instances, and specify the upfront price to receive for them. Your Standard Reserved Instance listings then become available for purchase. To view the details of your Standard Reserved Instance listing, you can use the <a>DescribeReservedInstancesListings</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_CreateReservedInstancesListing',
    },
  })
