import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribereservedinstanceslistingsModel } from './model'

export const actionDescribereservedinstanceslistings = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeReservedInstancesListings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedinstanceslistingsModel.GET_DescribeReservedInstancesListingsQuery,
    headers:
      ActionDescribereservedinstanceslistingsModel.GET_DescribeReservedInstancesListingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes your account's Reserved Instance listings in the Reserved Instance Marketplace.</p> <p>The Reserved Instance Marketplace matches sellers who want to resell Reserved Instance capacity that they no longer need with buyers who want to purchase additional capacity. Reserved Instances bought and sold through the Reserved Instance Marketplace work like any other Reserved Instances.</p> <p>As a seller, you choose to list some or all of your Reserved Instances, and you specify the upfront price to receive for them. Your Reserved Instances are then listed in the Reserved Instance Marketplace and are available for purchase.</p> <p>As a buyer, you specify the configuration of the Reserved Instance to purchase, and the Marketplace matches what you're searching for with what's available. The Marketplace first sells the lowest priced Reserved Instances to you, and continues to sell available Reserved Instance listings to you until your demand is met. You are charged based on the total price of all of the listings that you purchase.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html\">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>",
      operationId: 'GET_DescribeReservedInstancesListings',
    },
  })
  .post('/#Action=DescribeReservedInstancesListings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedinstanceslistingsModel.POST_DescribeReservedInstancesListingsQuery,
    headers:
      ActionDescribereservedinstanceslistingsModel.POST_DescribeReservedInstancesListingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes your account's Reserved Instance listings in the Reserved Instance Marketplace.</p> <p>The Reserved Instance Marketplace matches sellers who want to resell Reserved Instance capacity that they no longer need with buyers who want to purchase additional capacity. Reserved Instances bought and sold through the Reserved Instance Marketplace work like any other Reserved Instances.</p> <p>As a seller, you choose to list some or all of your Reserved Instances, and you specify the upfront price to receive for them. Your Reserved Instances are then listed in the Reserved Instance Marketplace and are available for purchase.</p> <p>As a buyer, you specify the configuration of the Reserved Instance to purchase, and the Marketplace matches what you're searching for with what's available. The Marketplace first sells the lowest priced Reserved Instances to you, and continues to sell available Reserved Instance listings to you until your demand is met. You are charged based on the total price of all of the listings that you purchase.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html\">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>",
      operationId: 'POST_DescribeReservedInstancesListings',
    },
  })
