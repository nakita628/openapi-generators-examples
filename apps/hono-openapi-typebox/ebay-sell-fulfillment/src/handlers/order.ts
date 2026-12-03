import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IssueRefundRequestSchema,
  OrderSchema,
  OrderSearchPagedCollectionSchema,
  RefundSchema,
  ShippingFulfillmentSchema,
  ShippingFulfillmentDetailsSchema,
  ShippingFulfillmentPagedCollectionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const orderHandler = new Hono()
  .get(
    '/order',
    describeRoute({
      description:
        'Use this call to search for and retrieve one or more orders based on their creation date, last modification date, or fulfillment status using the <b>filter</b> parameter. You can alternatively specify a list of orders using the <b>orderIds</b> parameter. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> objects contain information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order\'s line items</li> <li>The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul> <br><br> <span class="tablenote"><strong>Important:</strong> In this call, the <b>cancelStatus.cancelRequests</b> array is returned but is always empty. Use the <b>getOrder</b> call instead, which returns this array fully populated with information about any cancellation requests.</span>',
      operationId: 'getOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrderSearchPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '30700': {
                category: 'REQUEST',
                description: 'Invalid filter name: {fieldname}',
                domain: 'API_FULFILLMENT',
              },
              '30800': {
                category: 'REQUEST',
                description: 'Invalid filter value {fieldvalue} for filter {fieldname}',
                domain: 'API_FULFILLMENT',
              },
              '30810': {
                category: 'REQUEST',
                description: 'Invalid date format',
                domain: 'API_FULFILLMENT',
              },
              '30820': {
                category: 'REQUEST',
                description: 'Start date is missing',
                domain: 'API_FULFILLMENT',
              },
              '30830': {
                category: 'REQUEST',
                description:
                  "Time range between start date and end date must be within '{allowedTime}' years.",
                domain: 'API_FULFILLMENT',
              },
              '30840': {
                category: 'REQUEST',
                description: 'Start date should be before end date',
                domain: 'API_FULFILLMENT',
              },
              '30850': {
                category: 'REQUEST',
                description: "Start and end dates can't be in the future",
                domain: 'API_FULFILLMENT',
              },
              '30900': {
                category: 'REQUEST',
                description:
                  'Exceeded maximum number of order IDs (the current limit is <code>50</code>)',
                domain: 'API_FULFILLMENT',
              },
              '31000': {
                category: 'REQUEST',
                description: 'Invalid offset: {offsetvalue}',
                domain: 'API_FULFILLMENT',
              },
              '31100': {
                category: 'REQUEST',
                description: 'Invalid limit: {limitvalue}',
                domain: 'API_FULFILLMENT',
              },
              '32800': {
                category: 'REQUEST',
                description: 'Invalid field group: {fieldGroup}',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '30500': {
                category: 'APPLICATION',
                description: 'System error',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
      tags: ['order'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fieldGroups: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
          orderIds: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    describeRoute({
      description:
        "Use this call to retrieve the contents of an order based on its unique identifier, <i>orderId</i>. This value was returned in the <b> getOrders</b> call's <b>orders.orderId</b> field when you searched for orders by creation date, modification date, or fulfillment status. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> object contains information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order's line items</li> <li> The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul>",
      operationId: 'getOrder',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '32100': {
                category: 'REQUEST',
                description: 'Invalid order ID: {orderId}',
                domain: 'API_FULFILLMENT',
              },
              '32800': {
                category: 'REQUEST',
                description: 'Invalid field group: {fieldGroup}',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '30500': {
                category: 'APPLICATION',
                description: 'System error',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
      tags: ['order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fieldGroups: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    describeRoute({
      description:
        "Use this call to retrieve the contents of all fulfillments currently defined for a specified order based on the order's unique identifier, <b>orderId</b>. This value is returned in the <b>getOrders</b> call's <b>members.orderId</b> field when you search for orders by creation date or shipment status.",
      operationId: 'getShippingFulfillments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShippingFulfillmentPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '32100': {
                category: 'REQUEST',
                description: 'Invalid order ID: {orderId}',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '30500': {
                category: 'APPLICATION',
                description: 'System error',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
      tags: ['shipping_fulfillment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    describeRoute({
      description:
        'When you group an order\'s line items into one or more packages, each package requires a corresponding plan for handling, addressing, and shipping; this is a <i>shipping fulfillment</i>. For each package, execute this call once to generate a shipping fulfillment associated with that package. <br><br> <span class="tablenote"><strong>Note:</strong> A single line item in an order can consist of multiple units of a purchased item, and one unit can consist of multiple parts or components. Although these components might be provided by the manufacturer in separate packaging, the seller must include all components of a given line item in the same package.</span> <br><br>Before using this call for a given package, you must determine which line items are in the package. If the package has been shipped, you should provide the date of shipment in the request. If not provided, it will default to the current date and time.',
      operationId: 'createShippingFulfillment',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description:
            'Created. The call also returns the following location code: <br><br><code>{ENV}/sell/fulfillment/v1/order/{ORDERID}/shipping_fulfillment/{FULFILLMENTID}</code> <br><br>The <code>ENV</code> string is the HTTPS path to the same eBay supported environment in which this call was issued. The <code>ORDERID</code> parameter is the unique identifier of the order addressed by this call; for example, <code>01-03955-36441</code>. The <code>FULFILLMENTID</code> parameter identifies the newly created fulfillment; for example, <code>9405509699937003457459</code>. Use this Get Fulfillment URI to retrieve the contents of the new fulfillment.',
          headers: {
            Location: {
              schema: {
                description:
                  'A successful call returns the following location code: <br><br><code>{ENV}/sell/fulfillment/v1/order/{ORDERID}/shipping_fulfillment/{FULFILLMENTID}</code> <br><br>The <code>ENV</code> string is the HTTPS path to the same eBay supported environment in which this call was issued. The <code>ORDERID</code> parameter is the unique identifier of the order addressed by this call; for example, <code>01-03955-36441</code>. The <code>FULFILLMENTID</code> parameter identifies the newly created fulfillment; for example, <code>9405509699937003457459</code>. Use this Get Fulfillment URI to retrieve the contents of the new fulfillment.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '32100': {
                category: 'REQUEST',
                description: 'Invalid Order Id: {orderId}',
                domain: 'API_FULFILLMENT',
              },
              '32200': {
                category: 'REQUEST',
                description: 'Invalid line item id: {lineItemId}',
                domain: 'API_FULFILLMENT',
              },
              '32210': {
                category: 'REQUEST',
                description: 'Duplicate line item in the request',
                domain: 'API_FULFILLMENT',
              },
              '32300': {
                category: 'REQUEST',
                description: 'Invalid shipment tracking number or carrier',
                domain: 'API_FULFILLMENT',
              },
              '32400': {
                category: 'REQUEST',
                description: 'Requested user is suspended',
                domain: 'API_FULFILLMENT',
              },
              '32500': {
                category: 'REQUEST',
                description: 'Invalid shipped date',
                domain: 'API_FULFILLMENT',
              },
              '32600': {
                category: 'REQUEST',
                description: 'Invalid input data',
                domain: 'API_FULFILLMENT',
              },
              '34100': {
                category: 'REQUEST',
                description: 'Maximum tracking number for order is exceeded',
                domain: 'API_FULFILLMENT',
              },
              '34200': {
                category: 'REQUEST',
                description:
                  'Line Items contain Global Shipping Program and non-Global Shipping Program orders',
                domain: 'API_FULFILLMENT',
              },
              '34300': {
                category: 'REQUEST',
                description:
                  'Mark As Shipped for multiple Global Shipping Program line items is not supported',
                domain: 'API_FULFILLMENT',
              },
              '34500': {
                category: 'REQUEST',
                description: 'Please use PUT operation for updating shipping fulfillment',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '409': { description: 'Conflict' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '30500': {
                category: 'APPLICATION',
                description: 'System error',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.fulfillment'] }],
      tags: ['shipping_fulfillment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(ShippingFulfillmentDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    describeRoute({
      description:
        "Use this call to retrieve the contents of a fulfillment based on its unique identifier, <b>fulfillmentId</b> (combined with the associated order's <b>orderId</b>). The <b>fulfillmentId</b> value was originally generated by the <b>createShippingFulfillment</b> call, and is returned by the <b>getShippingFulfillments</b> call in the <b>members.fulfillmentId</b> field.",
      operationId: 'getShippingFulfillment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShippingFulfillmentSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '32100': {
                category: 'REQUEST',
                description: 'Invalid order ID: {orderId}',
                domain: 'API_FULFILLMENT',
              },
              '32110': {
                category: 'REQUEST',
                description: 'Invalid shipping fulfillment ID: {fulfillmentId}',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '30500': {
                category: 'APPLICATION',
                description: 'System error',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
      tags: ['shipping_fulfillment'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ fulfillmentId: Type.String(), orderId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    describeRoute({
      description:
        '<div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span> Due to EU &amp; UK Payments regulatory requirements, an additional security verification via Digital Signatures is required for certain API calls that are made on behalf of EU/UK sellers, including <b>issueRefund</b>. Please refer to <a href="/develop/guides/digital-signatures-for-apis " target="_blank">Digital Signatures for APIs</a> to learn more on the impacted APIs and the process to create signatures to be included in the HTTP payload.</p></div><br> This method allows a seller to issue a full or partial refund to a buyer for an order. Full or partial refunds can be issued at the order level or line item level.<br><br>The refunds issued through this method are processed asynchronously, so the refund will not show as \'Refunded\' right away. A seller will have to make a subsequent <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> call to check the status of the refund.  The status of an order refund can be found in the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder#response.paymentSummary.refunds.refundStatus" target="_blank">paymentSummary.refunds.refundStatus</a> field of the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> response.',
      operationId: 'issueRefund',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefundSchema)) } },
          description: 'OK',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '34901': {
                category: 'REQUEST',
                description: "Order id can't be null or empty.",
                domain: 'API_FULFILLMENT',
              },
              '34902': {
                category: 'REQUEST',
                description: "Request can't be empty.",
                domain: 'API_FULFILLMENT',
              },
              '34903': {
                category: 'REQUEST',
                description: 'The refund reason must be specified.',
                domain: 'API_FULFILLMENT',
              },
              '34905': {
                category: 'REQUEST',
                description: 'Either orderLevelRefundAmount or refundItems must be specified.',
                domain: 'API_FULFILLMENT',
              },
              '34906': {
                category: 'REQUEST',
                description: 'The amount value must be specified.',
                domain: 'API_FULFILLMENT',
              },
              '34907': {
                category: 'REQUEST',
                description: 'The amount value must be positive and within two decimals.',
                domain: 'API_FULFILLMENT',
              },
              '34908': {
                category: 'REQUEST',
                description: 'The amount currency must be specified.',
                domain: 'API_FULFILLMENT',
              },
              '34909': {
                category: 'REQUEST',
                description: "The amount currency isn't correct.",
                domain: 'API_FULFILLMENT',
              },
              '34910': {
                category: 'REQUEST',
                description:
                  'Either legacyReference or lineItemId must be specified for item level refund.',
                domain: 'API_FULFILLMENT',
              },
              '34911': {
                category: 'REQUEST',
                description:
                  'Legacy item id must be specified for item level refund if you use legacyReference.',
                domain: 'API_FULFILLMENT',
              },
              '34912': {
                category: 'REQUEST',
                description:
                  'Legacy transaction id must be specified for item level refund if you use legacyReference.',
                domain: 'API_FULFILLMENT',
              },
              '34914': {
                category: 'REQUEST',
                description: "Can't find the item in the order.",
                domain: 'API_FULFILLMENT',
              },
              '34915': {
                category: 'REQUEST',
                description: 'The refund amount exceeds order amount.',
                domain: 'API_FULFILLMENT',
              },
              '34916': {
                category: 'BUSINESS',
                description:
                  "A post-transaction case exists on this order, seller refund can't be triggered.",
                domain: 'API_FULFILLMENT',
              },
              '34917': {
                category: 'BUSINESS',
                description: 'This order was already refunded.',
                domain: 'API_FULFILLMENT',
              },
              '34920': {
                category: 'BUSINESS',
                description: "It's too late to issue a refund for this order.",
                domain: 'API_FULFILLMENT',
              },
              '34921': {
                category: 'REQUEST',
                description:
                  "The comment exceeds the length limit, please make sure it doesn't exceed 1000 characters.",
                domain: 'API_FULFILLMENT',
              },
              '34922': {
                category: 'REQUEST',
                description: "Refund can't be issued while previous refund is processing.",
                domain: 'API_FULFILLMENT',
              },
              '34923': {
                category: 'REQUEST',
                description: 'Refund cannot be issued for this type of order.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '403': { description: 'Access Forbidden' },
        '404': {
          description: 'Resource Not found',
          'x-response-codes': {
            errors: {
              '34913': {
                category: 'REQUEST',
                description: 'Can not find the order.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '34918': {
                category: 'BUSINESS',
                description: 'This is not an eBay managed payments order.',
                domain: 'API_FULFILLMENT',
              },
              '34919': {
                category: 'REQUEST',
                description: 'Unauthorized access.',
                domain: 'API_FULFILLMENT',
              },
              '34924': {
                category: 'BUSINESS',
                description: 'The item refund amount exceeds the item remaining amount.',
                domain: 'API_FULFILLMENT',
              },
              '34925': {
                category: 'BUSINESS',
                description:
                  "The refund operation could not be completed with any of the payment methods saved to the seller's account.",
                domain: 'API_FULFILLMENT',
              },
              '34926': {
                category: 'BUSINESS',
                description:
                  'A suitable payment method could not be found for the refund operation. Please resolve in Seller Hub.',
                domain: 'API_FULFILLMENT',
              },
              '34927': {
                category: 'BUSINESS',
                description:
                  'The selected payment method for the refund operation was invalid or declined.',
                domain: 'API_FULFILLMENT',
              },
              '34928': {
                category: 'BUSINESS',
                description:
                  'Your refund did not go through because we could not verify your payment option. Please change your payment option and try again.',
                domain: 'API_FULFILLMENT',
              },
              '34929': {
                category: 'REQUEST',
                description:
                  'You cannot refund this order yet since the buyer payment has not been processed. Please try again later.',
                domain: 'API_FULFILLMENT',
              },
              '34930': {
                category: 'REQUEST',
                description:
                  'Default payment method limit exceeded. Please use a different payment option or try again later.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '34900': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.finances'] }],
      summary: 'Issue Refund',
      tags: ['order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
    validator('json', toStandardSchemaV1(IssueRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
