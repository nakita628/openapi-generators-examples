import { Elysia } from 'elysia'
import {
  CategorySchema,
  CategoryCodeSchema,
  CategoryListSchema,
  CategoryNameSchema,
  DescribeServicesRequestSchema,
  DescribeServicesResponseSchema,
  InternalServerErrorSchema,
  LanguageSchema,
  ServiceSchema,
  ServiceCodeSchema,
  ServiceCodeListSchema,
  ServiceListSchema,
  ServiceNameSchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415DescribeservicesModel } from './model'

export const xAmzTargetAwssupport20130415Describeservices = new Elysia()
  .model({
    Category: CategorySchema,
    CategoryCode: CategoryCodeSchema,
    CategoryList: CategoryListSchema,
    CategoryName: CategoryNameSchema,
    DescribeServicesRequest: DescribeServicesRequestSchema,
    DescribeServicesResponse: DescribeServicesResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    Language: LanguageSchema,
    Service: ServiceSchema,
    ServiceCode: ServiceCodeSchema,
    ServiceCodeList: ServiceCodeListSchema,
    ServiceList: ServiceListSchema,
    ServiceName: ServiceNameSchema,
  })
  .post('/#X-Amz-Target=AWSSupport_20130415.DescribeServices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssupport20130415DescribeservicesModel.DescribeServicesHeaders,
    body: 'DescribeServicesRequest',
    response: { 200: 'DescribeServicesResponse', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>Returns the current list of Amazon Web Services services and a list of service categories for each service. You then use service names and categories in your <a>CreateCase</a> requests. Each Amazon Web Services service has its own set of categories.</p> <p>The service codes and category codes correspond to the values that appear in the <b>Service</b> and <b>Category</b> lists on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page. The values in those fields don\'t necessarily match the service codes and categories returned by the <code>DescribeServices</code> operation. Always use the service codes and categories that the <code>DescribeServices</code> operation returns, so that you have the most recent set of service and category codes.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      operationId: 'DescribeServices',
    },
  })
