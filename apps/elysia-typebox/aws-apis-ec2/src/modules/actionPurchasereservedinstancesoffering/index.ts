import { Elysia, t } from 'elysia'
import { CurrencyCodeValuesSchema, DoubleSchema } from '../../components/schemas'
import { ActionPurchasereservedinstancesofferingModel } from './model'

export const actionPurchasereservedinstancesoffering = new Elysia()
  .model({ CurrencyCodeValues: CurrencyCodeValuesSchema, Double: DoubleSchema })
  .get('/#Action=PurchaseReservedInstancesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasereservedinstancesofferingModel.GET_PurchaseReservedInstancesOfferingQuery,
    headers:
      ActionPurchasereservedinstancesofferingModel.GET_PurchaseReservedInstancesOfferingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing.</p> <p>Use <a>DescribeReservedInstancesOfferings</a> to get a list of Reserved Instance offerings that match your specifications. After you\'ve purchased a Reserved Instance, you can check for your new Reserved Instance with <a>DescribeReservedInstances</a>.</p> <p>To queue a purchase for a future date and time, specify a purchase time. If you do not specify a purchase time, the default is the current time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_PurchaseReservedInstancesOffering',
    },
  })
  .post('/#Action=PurchaseReservedInstancesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasereservedinstancesofferingModel.POST_PurchaseReservedInstancesOfferingQuery,
    headers:
      ActionPurchasereservedinstancesofferingModel.POST_PurchaseReservedInstancesOfferingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a lower hourly rate compared to On-Demand instance pricing.</p> <p>Use <a>DescribeReservedInstancesOfferings</a> to get a list of Reserved Instance offerings that match your specifications. After you\'ve purchased a Reserved Instance, you can check for your new Reserved Instance with <a>DescribeReservedInstances</a>.</p> <p>To queue a purchase for a future date and time, specify a purchase time. If you do not specify a purchase time, the default is the current time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_PurchaseReservedInstancesOffering',
    },
  })
