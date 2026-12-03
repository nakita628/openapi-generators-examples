import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddLogRequestSchema,
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  CommititemfeedorderstatusRequestSchema,
  ExportCompletedResponseSchema,
  ExportInProgressResponseSchema,
  FeedConfigurationRequestSchema,
  GetConversationSchema,
  GetPaymenttransactionSchema,
  GetfeedorderstatusSchema,
  HookConfigurationSchema,
  HookConfigurationRequestSchema,
  InvoiceNotificationRequestSchema,
  ListOrdersSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  RegisterChangeSchema,
  RegisterChangeRequestSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
  TestJSONataExpressionSchema,
  UpdateTrackingStatusSchema,
  UpdateTrackingStatusRequestSchema,
  UpdatepartialinvoiceSendTrackingNumberSchema,
  UpdatepartialinvoiceSendTrackingNumberRequestSchema,
  UserorderdetailsSchema,
  UserorderslistSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
      operationId: 'GetWindowToChangeSeller',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: { response: { value: 2 } },
              schema: resolver(
                z.int().meta({ description: 'Window to change seller measured in days.' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get window to change seller',
      tags: ['Change seller'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    describeRoute({
      deprecated: false,
      description:
        'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
      operationId: 'UpdateWindowToChangeSeller',
      responses: { '201': { description: 'Created', headers: {} } },
      summary: 'Update window to change seller',
      tags: ['Change seller'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        waitingTime: z
          .int()
          .meta({
            description:
              'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list of all order reports that are `completed`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
      operationId: 'StatusCompleted',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  cancelled: false,
                  completedDate: '2017-05-10T18:31:35.5530698+00:00',
                  dateOfRequest: '2017-05-10T18:31:28.3984674+00:00',
                  email: 'renan.servare@vtex.com.br',
                  filter: 'generateCsv=true&orderBy=creationDate%2cdesc&page=1&utc=-0300',
                  hostUri: 'http://accountname.vtexcommercestable.com.br/',
                  id: 'a83d6d30-a52a-4706-9fc9-e2e7c1841acb',
                  instanceId: 'i-0b359c34e40c3f281',
                  lasUpdateTime: '2017-05-10T18:31:35.5250685+00:00',
                  linkToDownload:
                    'http://accountname.vtexcommercestable.com.br/api/oms/pub/636300378883984674/report?AWSAccessKeyId=ASIAJM7A43QHIYFHFSMQ&Expires=1494527496&x-amz-security-token=FQoDYXdzEHsaDBnJIX7Yxf7j6gEuTCK3A3AS4wJiFF97%2FpIGtq4rpqA2F7CqU0g%2BIhPPdD%2FaqnF9TKxX1%2BSj4JloO%2F54XdgL3VZyb%2B76Z0FrOZAYnGZvuE%2FMB4KUz1d4NKFOh0sFt%2FxzYFrBOLvMO%2F%2FW3LMG%2FuyiHecP9pYceVysntj41jJeRcLG%2BRBN4Z69TQBQrUp%2FOS%2FOaJFssVvF6olk5WjK9gYxBDpUUiOQvyAIdhmRKiMfhfOSdT%2FgrPG06YGJE18lm4kIThxH3aqE1k2pl3gVd250QRFzGrFRCPgylnlm5C9xEFf2Mr794Dc2I2ki5GCR8Vhxwgi3rlCvI4G8R1PIXcwG7YfFyzb%2BgKUYCsAcvUschtbpWm5ahXZsJG2FioeFIzHbd3xQ5I2yjV9lrKyUiQHjxsyX7Z0dd7YkKkclmOR85wrhgxHLLpOrM021lYNbm1K9a%2FfPjIOxhMt3a1dgkwNaIJmgxnY3n%2FDgNSJsDpYEpckx9tNqbcuCEJYLC54fmbOH%2B3Nip%2Fks3X%2FBmvzo2iB79Y5cucIEkl9wFeKr9kqw5t5u4ciFf%2F4opHnT85eHZm3POEYsD9XxcIHUrlYyLbMawaFwBgklp6oo7LDNyAU%3D&Signature=%2BFGUxl8zViIqttg5f5y%2F9tbAQhw%3D',
                  publishId: '263fd533551e445caceec991385ef610',
                  query:
                    '{"Queries":[{"Quoted":true,"FieldName":"InstanceId","FieldValue":"263FD533551E445CACEEC991385EF610"},{"Quoted":true,"FieldName":"OrderIsComplete","FieldValue":"True"}],"Oper":"AND"}',
                  rowNumber: 8,
                  rowsProcessed: 8,
                  startDate: '2017-05-10T18:31:27.4043359+00:00',
                  utcTime: '-0300',
                },
              ],
              schema: resolver(z.array(ExportCompletedResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'close', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Wed, 10 May 2017 18:32:41 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.36.4', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: { 'text/plain': { example: 'omsapi-v1.5.161', schema: { type: 'string' } } },
            },
          },
        },
      },
      summary: "Export order report with status 'Completed'",
      tags: ['Export order report'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list of all order reports that are `in progress`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
      operationId: 'StatusInProgress',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  cancelled: false,
                  completedDate: '2022-05-10T16:21:30.7714518+00:00',
                  dateOfRequest: '2017-05-10T16:21:31.7452567+00:00',
                  email: 'renan.servare@vtex.com.br',
                  filter: 'generateCsv=true&orderBy=creationDate%2cdesc&page=1&utc=-0300',
                  hostUri: 'http://accountname.vtexcommercestable.com.br/',
                  id: 'b7bdafba-2456-4aba-9bc0-1d598df685bd',
                  instanceId: 'i-0a3b7a89f1fe13ba9',
                  lasUpdateTime: '2017-05-10T16:21:30.7714518+00:00',
                  linkToDownload: 'download.link.url.com',
                  publishId: '263fd533551e445caceec991385ef610',
                  query:
                    '{"Queries":[{"Quoted":true,"FieldName":"InstanceId","FieldValue":"263FD533551E445CACEEC991385EF610"},{"Quoted":true,"FieldName":"OrderIsComplete","FieldValue":"True"}],"Oper":"AND"}',
                  rowNumber: 0,
                  rowsProcessed: 0,
                  startDate: '2017-05-10T16:21:30.7714518+00:00',
                  utcTime: '-0300',
                },
              ],
              schema: resolver(z.array(ExportInProgressResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '780', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Wed, 10 May 2017 16:21:34 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.36.4', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: { 'text/plain': { example: 'omsapi-v1.5.161', schema: { type: 'string' } } },
            },
          },
        },
      },
      summary: "Export order report with status 'In Progress'",
      tags: ['Export order report'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    describeRoute({
      deprecated: false,
      description: 'Get feed order status (deprecated)',
      operationId: 'Getfeedorderstatus',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get feed order status',
      tags: ['Feed v2 (deprecated)'],
    }),
    validator('query', z.object({ maxLot: z.string().default('{{maxLot}}') })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a list of orders according to the filters described below. \r\n\r\nThe limit of information retrieval is 30 pages, the default number of orders per page is 15 and it is possible to configure it up to 100 using the  `per_page` parameter. \r\n\r\n Be aware that as of October 3rd, 2018, this endpoint will not return the `items` property. \n\r\n\r> This should **not** be used for integrations. Use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed) for this purpose.\n\r\n\rThis endpoint returns only orders that already have been indexed, which takes approximately four minutes. Because of this, the data retrieved may present inconsistencies. To get live up-to-date information and [build order integrations](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration) use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'ListOrders',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                facets: [],
                list: [
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-02-07T21:29:54+00:00',
                    callCenterOperatorName: null,
                    clientName: 'J C',
                    creationDate: '2019-02-04T10:29:11+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Sua Nota Fiscal foi emitida. Referente ao Pedido #v502559llux-01 Olá, J. Estamos empacotando seu produto para providenci',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: '1306331686122-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Boleto Bancário',
                    salesChannel: '1',
                    sequence: '502559',
                    status: 'invoiced',
                    statusDescription: 'Faturado',
                    totalItems: 1,
                    totalValue: 7453,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2019-02-04T20:33:46+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-01-28T20:33:04+00:00',
                    callCenterOperatorName: null,
                    clientName: 'Rodrigo VTEX',
                    creationDate: '2019-01-28T20:09:43+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store Seu pedido foi alterado! Pedido realizado em: 28/01/2019 Olá, Rodrigo. Seu pedido foi alterado. Seguem informações abaixo: ',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502556llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Boleto Bancário',
                    salesChannel: '1',
                    sequence: '502556',
                    status: 'handling',
                    statusDescription: 'Preparando Entrega',
                    totalItems: 1,
                    totalValue: 1160,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2019-01-31T12:36:30+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-01-24T12:36:01+00:00',
                    callCenterOperatorName: null,
                    clientName: 'test test',
                    creationDate: '2019-01-24T12:35:19+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Sua Nota Fiscal foi emitida. Referente ao Pedido #v502553llux-01 Olá, test. Estamos empacotando seu produto para provide',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502553llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Mastercard',
                    salesChannel: '1',
                    sequence: '502554',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 10150,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2019-01-30T16:40:55+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-01-23T16:40:27+00:00',
                    callCenterOperatorName: null,
                    clientName: 'test test',
                    creationDate: '2019-01-23T16:39:45+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502550llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502550llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Mastercard',
                    salesChannel: '1',
                    sequence: '502551',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 10150,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2019-01-30T16:35:30+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-01-23T16:35:04+00:00',
                    callCenterOperatorName: null,
                    clientName: 'test test',
                    creationDate: '2019-01-23T16:34:20+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502547llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502547llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Mastercard',
                    salesChannel: '1',
                    sequence: '502548',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 10150,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'test test',
                    creationDate: '2018-12-28T18:15:28+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502544llux-01 Resumo Itens R$ 89,90 Total R$ 89,90 Produto Alavanca De M',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502544llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Boleto Bancário',
                    salesChannel: '1',
                    sequence: '502544',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 8990,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Douglas Rodrigues',
                    creationDate: '2018-12-18T18:48:17+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502541llux-01 Resumo Itens R$ 32,90 Total R$ 32,90 Produto Bay Max L 1 u',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502541llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Boleto Bancário',
                    salesChannel: '1',
                    sequence: '502541',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 3290,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2018-12-19T18:22:26+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2018-12-12T18:22:22+00:00',
                    callCenterOperatorName: null,
                    clientName: 'test test',
                    creationDate: '2018-12-12T18:21:47+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pagamento foi aprovado. Referente ao Pedido #v502538llux-01 Olá, test. Estamos providenciando a emissão da Nota Fisc',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502538llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Mastercard',
                    salesChannel: '1',
                    sequence: '502538',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 8990,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: '2018-11-30T17:34:42+00:00',
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-30T17:34:01+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: 'cancelamento teste shp ',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '880102018018-01',
                    orderId: 'SCP-880102018018-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502537',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: '2018-11-30T17:29:22+00:00',
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-30T17:28:35+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '880091692043-01',
                    orderId: 'SCP-880091692043-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502536',
                    status: 'invoiced',
                    statusDescription: 'Faturado',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: '2018-11-30T17:18:44+00:00',
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-30T17:18:00+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: 'Teste de cancelamento do ShopFácil ',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '880091058221-01',
                    orderId: 'SCP-880091058221-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502535',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2018-12-07T17:11:39+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: '2018-11-30T17:11:42+00:00',
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-30T17:10:59+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '880090643370-01',
                    orderId: 'SCP-880090643370-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502534',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-30T17:10:45+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '880090622238-01',
                    orderId: 'SCP-880090622238-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502533',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'MNC',
                    authorizedDate: '2018-11-20T21:13:06+00:00',
                    callCenterOperatorName: null,
                    clientName: 'Carlos VTEX',
                    creationDate: '2018-11-20T21:09:01+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '877730530419-01',
                    orderId: 'MNC-877730530419-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502532',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 1,
                    totalValue: 11150,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2018-11-23T16:58:48+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: 'SCP',
                    authorizedDate: '2018-11-16T16:58:53+00:00',
                    callCenterOperatorName: null,
                    clientName: 'roberta grecco',
                    creationDate: '2018-11-16T16:58:18+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '876733475998-01',
                    orderId: 'SCP-876733475998-01',
                    orderIsComplete: true,
                    origin: 'Fulfillment',
                    paymentNames: '',
                    salesChannel: '1',
                    sequence: '502531',
                    status: 'ready-for-handling',
                    statusDescription: 'Pronto para o manuseio',
                    totalItems: 1,
                    totalValue: 1250,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                ],
                paging: { currentPage: 1, pages: 6, perPage: 15, total: 84 },
                stats: {
                  stats: {
                    totalItems: {
                      Count: 84,
                      Facets: {
                        currencyCode: {
                          BRL: {
                            Count: 84,
                            Facets: null,
                            Max: 89,
                            Mean: 2.2261904761904763,
                            Min: 1,
                            Missing: 0,
                            StdDev: 9.660940100525016,
                            Sum: 187,
                            SumOfSquares: 8163,
                          },
                        },
                        origin: {
                          Fulfillment: {
                            Count: 68,
                            Facets: null,
                            Max: 1,
                            Mean: 1,
                            Min: 1,
                            Missing: 0,
                            StdDev: 0,
                            Sum: 68,
                            SumOfSquares: 68,
                          },
                          Marketplace: {
                            Count: 16,
                            Facets: null,
                            Max: 89,
                            Mean: 7.4375,
                            Min: 1,
                            Missing: 0,
                            StdDev: 21.92401651157926,
                            Sum: 119,
                            SumOfSquares: 8095,
                          },
                        },
                      },
                      Max: 89,
                      Mean: 2.2261904761904763,
                      Min: 1,
                      Missing: 0,
                      StdDev: 9.660940100525016,
                      Sum: 187,
                      SumOfSquares: 8163,
                    },
                    totalValue: {
                      Count: 84,
                      Facets: {
                        currencyCode: {
                          BRL: {
                            Count: 84,
                            Facets: null,
                            Max: 21526180,
                            Mean: 262672.75,
                            Min: 1160,
                            Missing: 0,
                            StdDev: 2348087.3869179883,
                            Sum: 22064511,
                            SumOfSquares: 463417439039853,
                          },
                        },
                        origin: {
                          Fulfillment: {
                            Count: 68,
                            Facets: null,
                            Max: 11150,
                            Mean: 1395.5882352941176,
                            Min: 1250,
                            Missing: 0,
                            StdDev: 1200.5513439298484,
                            Sum: 94900,
                            SumOfSquares: 229010000,
                          },
                          Marketplace: {
                            Count: 16,
                            Facets: null,
                            Max: 21526180,
                            Mean: 1373100.6875,
                            Min: 1160,
                            Missing: 0,
                            StdDev: 5374326.141087491,
                            Sum: 21969611,
                            SumOfSquares: 463417210029853,
                          },
                        },
                      },
                      Max: 21526180,
                      Mean: 262672.75,
                      Min: 1160,
                      Missing: 0,
                      StdDev: 2348087.3869179883,
                      Sum: 22064511,
                      SumOfSquares: 463417439039853,
                    },
                  },
                },
              },
              schema: resolver(ListOrdersSchema),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'close', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Mon, 13 Feb 2017 15:25:12 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: { 'text/plain': { example: 'omsapi-v1.5.135', schema: { type: 'string' } } },
            },
          },
        },
      },
      summary: 'List orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      z.object({
        orderBy: z.string().default('v502556llux-01,asc').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
        f_creationDate: z
          .string()
          .default('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
        f_hasInputInvoice: z.stringbool().default(false).exactOptional(),
        q: z
          .string()
          .default(
            '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
          )
          .exactOptional(),
        utc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-2000)
          .exactOptional(),
        f_shippingEstimate: z.string().default('0.days').exactOptional(),
        f_invoicedDate: z
          .string()
          .default('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_authorizedDate: z
          .string()
          .default('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_UtmSource: z.string().default('christmas_campaign').exactOptional(),
        f_sellerNames: z.string().default('SellerName').exactOptional(),
        f_callCenterOperatorName: z.string().default('Operator%20Name').exactOptional(),
        f_salesChannel: z.string().default('Main').exactOptional(),
        salesChannelId: z.string().default('1').exactOptional(),
        f_affiliateId: z.string().default('WLM').exactOptional(),
        f_status: z.string().default('ready-for-handling').exactOptional(),
        incompleteOrders: z.stringbool().default(true).exactOptional(),
        f_paymentNames: z.string().default('Visa').exactOptional(),
        f_RnB: z.string().default('Free+Shipping').exactOptional(),
        searchField: z
          .string()
          .default(
            "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
          )
          .exactOptional(),
        f_isInstore: z.stringbool().default(true).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint retrieves order details by searching a specific order ID or sequence number.\n\r\n\r> The `View order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).\r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer\'s journey.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "orderId": "1244730712239-01",\r\n    "sequence": "502790",\r\n    "marketplaceOrderId": "",\r\n    "marketplaceServicesEndpoint": null,\r\n    "sellerOrderId": "SLR-1244730712239-01",\r\n    "origin": "Marketplace",\r\n    "affiliateId": "",\r\n    "salesChannel": "1",\r\n    "merchantName": null,\r\n    "status": "payment-approved",\r\n    "statusDescription": "Pagamento Aprovado",\r\n    "value": 2012,\r\n    "creationDate": "2022-07-06T09:11:51.4597231+00:00",\r\n    "lastChange": "2022-07-06T09:12:00.2849749+00:00",\r\n    "orderGroup": "1244730712239",\r\n    "totals": [\r\n        {\r\n            "id": "Items",\r\n            "name": "Total dos Itens",\r\n            "value": 2265\r\n        },\r\n        {\r\n            "id": "Discounts",\r\n            "name": "Total dos Descontos",\r\n            "value": -453\r\n        },\r\n        {\r\n            "id": "Shipping",\r\n            "name": "Total do Frete",\r\n            "value": 200\r\n        },\r\n        {\r\n            "id": "Tax",\r\n            "name": "Total da Taxa",\r\n            "value": 0\r\n        }\r\n    ],\r\n    "items": [\r\n        {\r\n            "uniqueId": "A14AD652AC5D40FBB0137D3ADA3CB800",\r\n            "id": "12",\r\n            "productId": "8",\r\n            "ean": null,\r\n            "lockId": null,\r\n            "itemAttachment": {\r\n                "content": {},\r\n                "name": null\r\n            },\r\n            "attachments": [],\r\n            "quantity": 1,\r\n            "seller": "ppxpssp",\r\n            "name": "Camiseta P Azul",\r\n            "refId": "COP01_P-A",\r\n            "price": 2265,\r\n            "listPrice": 2265,\r\n            "manualPrice": null,\r\n            "priceTags": [\r\n                {\r\n                    "name": "discount@price-d0231eb3-e9a4-47b2-9c74-bc346df11ce4#e9bb430d-30b3-4461-a86e-f66f35b2915d",\r\n                    "value": -453,\r\n                    "isPercentual": false,\r\n                    "identifier": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                    "rawValue": -4.53,\r\n                    "rate": null,\r\n                    "jurisCode": null,\r\n                    "jurisType": null,\r\n                    "jurisName": null\r\n                }\r\n            ],\r\n            "imageUrl": "https://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n            "detailUrl": "/camiseta/p",\r\n            "components": [],\r\n            "bundleItems": [],\r\n            "params": [],\r\n            "offerings": [],\r\n            "sellerSku": "12",\r\n            "priceValidUntil": "2023-07-06T09:11:04.0000000+00:00",\r\n            "commission": 0,\r\n            "tax": 0,\r\n            "preSaleDate": null,\r\n            "additionalInfo": {\r\n                "brandName": "Marca TOP",\r\n                "brandId": "2000001",\r\n                "categoriesIds": "/7/",\r\n                "categories": [\r\n                    {\r\n                        "id": 7,\r\n                        "name": "Roupas"\r\n                    }\r\n                ],\r\n                "productClusterId": "",\r\n                "commercialConditionId": "1",\r\n                "dimension": {\r\n                    "cubicweight": 1.0000,\r\n                    "height": 6.0000,\r\n                    "length": 10.0000,\r\n                    "weight": 4.0000,\r\n                    "width": 8.0000\r\n                },\r\n                "offeringInfo": null,\r\n                "offeringType": null,\r\n                "offeringTypeId": null\r\n            },\r\n            "measurementUnit": "un",\r\n            "unitMultiplier": 1.0000,\r\n            "sellingPrice": 1812,\r\n            "isGift": false,\r\n            "shippingPrice": null,\r\n            "rewardValue": 0,\r\n            "freightCommission": 0,\r\n            "priceDefinition": {\r\n                "sellingPrices": [\r\n                    {\r\n                        "value": 1812,\r\n                        "quantity": 1\r\n                    }\r\n                ],\r\n                "calculatedSellingPrice": 1812,\r\n                "total": 1812\r\n            },\r\n            "taxCode": "1122",\r\n            "parentItemIndex": null,\r\n            "parentAssemblyBinding": null,\r\n            "callCenterOperator": null,\r\n            "serialNumbers": null,\r\n            "assemblies": [],\r\n            "costPrice": null\r\n        }\r\n    ],\r\n    "marketplaceItems": [],\r\n    "clientProfileData": {\r\n        "id": "clientProfileData",\r\n        "email": "0bf94cbf23ff410aaaf7c707dd8a808c@ct.vtex.com.br",\r\n        "firstName": "Paulo",\r\n        "lastName": "Filho",\r\n        "documentType": "cpf",\r\n        "document": "11156703794",\r\n        "phone": "+5521971126360",\r\n        "corporateName": null,\r\n        "tradeName": null,\r\n        "corporateDocument": null,\r\n        "stateInscription": null,\r\n        "corporatePhone": null,\r\n        "isCorporate": false,\r\n        "userProfileId": "ca0695a8-df34-4076-8663-725041930c75",\r\n        "customerClass": null\r\n    },\r\n    "giftRegistryData": null,\r\n    "marketingData": {\r\n        "id": "marketingData",\r\n        "utmSource": null,\r\n        "utmPartner": null,\r\n        "utmMedium": null,\r\n        "utmCampaign": null,\r\n        "coupon": null,\r\n        "utmiCampaign": null,\r\n        "utmipage": null,\r\n        "utmiPart": null,\r\n        "marketingTags": [\r\n            "vtex-subscription"\r\n        ]\r\n    },\r\n    "ratesAndBenefitsData": {\r\n        "id": "ratesAndBenefitsData",\r\n        "rateAndBenefitsIdentifiers": [\r\n            {\r\n                "description": "Desconto de 20% no pedido para assinatura",\r\n                "featured": true,\r\n                "id": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                "name": "Desconto 20% assinante",\r\n                "matchedParameters": {},\r\n                "additionalInfo": null\r\n            }\r\n        ]\r\n    },\r\n    "shippingData": {\r\n        "id": "shippingData",\r\n        "address": {\r\n            "addressType": "residential",\r\n            "receiverName": "Paulo Filho",\r\n            "addressId": "1651158093975",\r\n            "postalCode": "21341-270",\r\n            "city": "Rio de Janeiro",\r\n            "state": "RJ",\r\n            "country": "BRA",\r\n            "street": "Rua Pinto Teles",\r\n            "number": "1",\r\n            "neighborhood": "Praça Seca",\r\n            "complement": null,\r\n            "reference": null,\r\n            "geoCoordinates": [\r\n                -43.350608825683594,\r\n                -22.886520385742188\r\n            ]\r\n        },\r\n        "logisticsInfo": [\r\n            {\r\n                "itemIndex": 0,\r\n                "selectedSla": "Normal",\r\n                "lockTTL": "12d",\r\n                "price": 200,\r\n                "listPrice": 200,\r\n                "sellingPrice": 200,\r\n                "deliveryWindow": null,\r\n                "deliveryCompany": "Transportadora",\r\n                "shippingEstimate": "2bd",\r\n                "shippingEstimateDate": "2022-07-08T09:11:57.8421126+00:00",\r\n                "slas": [\r\n                    {\r\n                        "id": "Normal",\r\n                        "name": "Normal",\r\n                        "shippingEstimate": "2bd",\r\n                        "deliveryWindow": null,\r\n                        "price": 200,\r\n                        "deliveryChannel": "delivery",\r\n                        "pickupStoreInfo": {\r\n                            "additionalInfo": null,\r\n                            "address": null,\r\n                            "dockId": null,\r\n                            "friendlyName": null,\r\n                            "isPickupStore": false\r\n                        },\r\n                        "polygonName": "",\r\n                        "lockTTL": "12d",\r\n                        "pickupPointId": null,\r\n                        "transitTime": "2bd"\r\n                    }\r\n                ],\r\n                "shipsTo": [\r\n                    "BRA"\r\n                ],\r\n                "deliveryIds": [\r\n                    {\r\n                        "courierId": "1",\r\n                        "courierName": "Transportadora",\r\n                        "dockId": "169fe66",\r\n                        "quantity": 1,\r\n                        "warehouseId": "166cb0c",\r\n                        "accountCarrierName": null\r\n                    }\r\n                ],\r\n                "deliveryChannel": "delivery",\r\n                "pickupStoreInfo": {\r\n                    "additionalInfo": null,\r\n                    "address": null,\r\n                    "dockId": null,\r\n                    "friendlyName": null,\r\n                    "isPickupStore": false\r\n                },\r\n                "addressId": "1651158093975",\r\n                "polygonName": "",\r\n                "pickupPointId": null,\r\n                "transitTime": "2bd"\r\n            }\r\n        ],\r\n        "trackingHints": null,\r\n        "selectedAddresses": [\r\n            {\r\n                "addressId": "1651158093975",\r\n                "addressType": "residential",\r\n                "receiverName": "Paulo Filho",\r\n                "street": "Rua Pinto Teles",\r\n                "number": "1",\r\n                "complement": null,\r\n                "neighborhood": "Praça Seca",\r\n                "postalCode": "21341-270",\r\n                "city": "Rio de Janeiro",\r\n                "state": "RJ",\r\n                "country": "BRA",\r\n                "reference": null,\r\n                "geoCoordinates": [\r\n                    -43.350608825683594,\r\n                    -22.886520385742188\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "paymentData": {\r\n        "giftCards": [],\r\n        "transactions": [\r\n            {\r\n                "isActive": true,\r\n                "transactionId": "A5BF0F884F314F788F4778B464EE1648",\r\n                "merchantName": "PPXPS",\r\n                "payments": [\r\n                    {\r\n                        "id": "06D8D76D4BD549EF9CC209D969ACBA84",\r\n                        "paymentSystem": "47",\r\n                        "paymentSystemName": "Cash",\r\n                        "value": 2012,\r\n                        "installments": 1,\r\n                        "referenceValue": 2012,\r\n                        "cardHolder": null,\r\n                        "cardNumber": null,\r\n                        "firstDigits": null,\r\n                        "lastDigits": null,\r\n                        "cvv2": null,\r\n                        "expireMonth": null,\r\n                        "expireYear": null,\r\n                        "url": null,\r\n                        "giftCardId": null,\r\n                        "giftCardName": null,\r\n                        "giftCardCaption": null,\r\n                        "redemptionCode": null,\r\n                        "group": "cash",\r\n                        "tid": null,\r\n                        "dueDate": null,\r\n                        "connectorResponses": {},\r\n                        "giftCardProvider": null,\r\n                        "giftCardAsDiscount": null,\r\n                        "koinUrl": null,\r\n                        "accountId": null,\r\n                        "parentAccountId": null,\r\n                        "bankIssuedInvoiceIdentificationNumber": null,\r\n                        "bankIssuedInvoiceIdentificationNumberFormatted": null,\r\n                        "bankIssuedInvoiceBarCodeNumber": null,\r\n                        "bankIssuedInvoiceBarCodeType": null,\r\n                        "billingAddress": null\r\n                    }\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "packageAttachment": {\r\n        "packages": []\r\n    },\r\n    "sellers": [\r\n        {\r\n            "id": "ppxpssp",\r\n            "name": "ppxpssp",\r\n            "logo": "",\r\n            "fulfillmentEndpoint": "http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=ppxpssp&affiliateId=SLR&sc=1"\r\n        }\r\n    ],\r\n    "callCenterOperatorData": null,\r\n    "followUpEmail": "0a902f64ba1443c3b26ab5cb0b2aad9e@ct.vtex.com.br",\r\n    "lastMessage": null,\r\n    "hostname": "ppxps",\r\n    "invoiceData": null,\r\n    "changesAttachment": null,\r\n    "openTextField": {\r\n        "value": "Order Created By VTEX Subscription System"\r\n    },\r\n    "roundingError": 0,\r\n    "orderFormId": "3d59650b4e9a447d80ecfac4830926d9",\r\n    "commercialConditionData": null,\r\n    "isCompleted": true,\r\n    "customData": null,\r\n    "storePreferencesData": {\r\n        "countryCode": "BRA",\r\n        "currencyCode": "BRL",\r\n        "currencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 2,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "currencyLocale": 1046,\r\n        "currencySymbol": "R$",\r\n        "timeZone": "E. South America Standard Time"\r\n    },\r\n    "allowCancellation": true,\r\n    "allowEdition": false,\r\n    "isCheckedIn": false,\r\n    "marketplace": null,\r\n    "authorizedDate": "2022-07-06T09:11:56.0006230+00:00",\r\n    "invoicedDate": null,\r\n    "cancelReason": null,\r\n    "itemMetadata": {\r\n        "Items": [\r\n            {\r\n                "Id": "12",\r\n                "Seller": "1",\r\n                "Name": "Camiseta P Azul",\r\n                "SkuName": "P Azul",\r\n                "ProductId": "8",\r\n                "RefId": "COP01_P-A",\r\n                "Ean": null,\r\n                "ImageUrl": "http://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n                "DetailUrl": "/camiseta/p",\r\n                "AssemblyOptions": []\r\n            }\r\n        ]\r\n    },\r\n    "subscriptionData": {\r\n        "SubscriptionGroupId": "C191822AF072C7508F9BBBC655FE8E60",\r\n        "Subscriptions": [\r\n            {\r\n                "ExecutionCount": 274,\r\n                "PriceAtSubscriptionDate": 2265.0,\r\n                "ItemIndex": 0,\r\n                "Plan": {\r\n                    "type": "RECURRING_PAYMENT",\r\n                    "frequency": {\r\n                        "periodicity": "DAILY",\r\n                        "interval": 1\r\n                    },\r\n                    "validity": {\r\n                        "begin": "2021-10-05T00:00:00.0000000+00:00",\r\n                        "end": null\r\n                    }\r\n                }\r\n            }\r\n        ]\r\n    },\r\n    "taxData": null,\r\n    "checkedInPickupPointId": null,\r\n    "cancellationData": null\r\n}\r\n```',
      operationId: 'GetOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                affiliateId: '',
                allowCancellation: false,
                allowEdition: false,
                approvedBy: "Person's name",
                authorizedDate: '2019-01-28T20:33:04+00:00',
                callCenterOperatorData: null,
                cancelReason: 'Explanation for cancellation',
                cancelledBy: "Person's name",
                changesAttachment: {
                  changesData: [
                    {
                      discountValue: 3290,
                      incrementValue: 0,
                      itemsAdded: [],
                      itemsRemoved: [
                        {
                          id: '1234568358',
                          name: 'Bay Max L',
                          price: 3290,
                          quantity: 1,
                          unitMultiplier: null,
                        },
                      ],
                      reason: 'Blah',
                      receipt: {
                        date: '2019-02-06T20:46:04.4003606+00:00',
                        orderId: 'v5195004lux-01',
                        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
                      },
                    },
                  ],
                  id: 'changeAttachment',
                },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '11047867702',
                  documentType: 'cpf',
                  email: 'rodrigo.cunha@vtex.com.br',
                  firstName: 'Rodrigo',
                  id: 'clientProfileData',
                  isCorporate: false,
                  lastName: 'VTEX',
                  phone: '+5521972321094',
                  stateInscription: null,
                  tradeName: null,
                  userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
                },
                commercialConditionData: null,
                creationDate: '2019-01-28T20:09:43.899958+00:00',
                customData: null,
                emailTracked: 'a27499cad31f42b7a771ae34f57c8358@ct.vtex.com.br',
                followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
                giftRegistryData: null,
                hostname: 'luxstore',
                invoiceData: null,
                invoicedDate: null,
                isCheckedIn: false,
                isCompleted: true,
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000023',
                      brandName: 'VTEX',
                      categoriesIds: '/1/',
                      commercialConditionId: '5',
                      dimension: {
                        cubicweight: 0.7031,
                        height: 15,
                        length: 15,
                        weight: 15,
                        width: 15,
                      },
                      offeringInfo: 'Fragile.',
                      offeringType: null,
                      offeringTypeId: null,
                      productClusterId: '135,142',
                    },
                    assemblies: [],
                    attachmentOfferings: [
                      {
                        name: 'vtex.subscription.weekly',
                        required: false,
                        schema: {
                          'vtex.subscription.key.frequency': {
                            Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                            MaximumNumberOfCharacters: 7,
                          },
                        },
                      },
                    ],
                    attachments: [],
                    bundleItems: [],
                    callCenterOperator: 'callCenterOp5473869',
                    commission: 0,
                    components: [],
                    costPrice: 52,
                    detailUrl: '/bay-max-9429485/p',
                    ean: null,
                    freightCommission: 0,
                    id: '1234568358',
                    imageUrl:
                      'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
                    isGift: false,
                    itemAttachment: { content: {}, name: null },
                    listPrice: 3290,
                    lockId: '00-v5195004lux-01',
                    manualPrice: null,
                    measurementUnit: 'un',
                    name: 'Bay Max L',
                    offerings: [],
                    params: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 3290,
                    priceDefinitions: {
                      calculatedSellingPrice: 99,
                      sellingPrices: [{ quantity: 1, value: 99 }],
                      total: 99,
                    },
                    priceTags: [],
                    priceValidUntil: null,
                    productId: '9429485',
                    quantity: 1,
                    refId: 'BIGHEROBML',
                    rewardValue: 0,
                    seller: '1',
                    sellerSku: '1234568358',
                    sellingPrice: 3290,
                    serialNumbers: '3',
                    shippingPrice: null,
                    tax: 0,
                    taxCode: null,
                    uniqueId: '87F0945396994B349158C7D9C9941442',
                    unitMultiplier: 1,
                  },
                ],
                lastChange: '2019-02-06T20:46:11.7010747+00:00',
                lastMessage: null,
                marketingData: 'marketing data',
                marketplace: {
                  baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                  isCertified: null,
                  name: 'luxstore',
                },
                marketplaceItems: [],
                marketplaceOrderId: '',
                marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                merchantName: null,
                openTextField: null,
                orderFormId: 'caae7471333e403f959fa5fd66951340',
                orderGroup: null,
                orderId: 'v5195004lux-01',
                origin: 'Marketplace',
                packageAttachment: { packages: [] },
                paymentData: {
                  transactions: [
                    {
                      isActive: true,
                      merchantName: 'luxstore',
                      payments: [
                        {
                          accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                          bankIssuedInvoiceBarCodeNumber:
                            '325349573975945245345439573421443986734065',
                          bankIssuedInvoiceBarCodeType: 'i25',
                          bankIssuedInvoiceIdentificationNumber:
                            '23797770100000019003099260100022107500729050',
                          bankIssuedInvoiceIdentificationNumberFormatted:
                            '32534.95739 75945.24534 54395.734214 5',
                          billingAddress: {},
                          cardHolder: null,
                          cardNumber: null,
                          connectorResponses: {
                            Message: 'logMessage',
                            ReturnCode: '200',
                            Tid: '94857956',
                            authId: '857956',
                          },
                          cvv2: null,
                          dueDate: '2019-02-02',
                          expireMonth: null,
                          expireYear: null,
                          firstDigits: null,
                          giftCardAsDiscount: false,
                          giftCardCaption: null,
                          giftCardId: null,
                          giftCardName: null,
                          giftCardProvider: 'presentCard',
                          group: 'bankInvoice',
                          id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                          installments: 1,
                          koinUrl: 'koinURL',
                          lastDigits: null,
                          parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
                          paymentSystem: '6',
                          paymentSystemName: 'Boleto Bancário',
                          redemptionCode: null,
                          referenceValue: 4450,
                          tid: null,
                          url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                          value: 4450,
                        },
                      ],
                      transactionId: '418213DE29634837A63DD693A937A696',
                    },
                  ],
                },
                ratesAndBenefitsData: {
                  id: 'ratesAndBenefitsData',
                  rateAndBenefitsIdentifiers: [],
                },
                roundingError: 0,
                salesChannel: '1',
                sellerOrderId: '00-v5195004lux-01',
                sellers: [
                  {
                    fulfillmentEndpoint:
                      'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
                    id: '1',
                    logo: 'https://sellersLogo/images.png',
                    name: 'Loja do Suporte',
                  },
                ],
                sequence: '502556',
                shippingData: {
                  address: {
                    addressId: '-1425945657910',
                    addressType: 'residential',
                    city: 'Rio de Janeiro',
                    complement: '3',
                    country: 'BRA',
                    entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                    geoCoordinates: [],
                    neighborhood: 'Botafogo',
                    number: '300',
                    postalCode: '22250-040',
                    receiverName: 'Rodrigo Cunha',
                    reference: null,
                    state: 'RJ',
                    street: 'Praia de Botafogo',
                    versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                  },
                  id: 'shippingData',
                  logisticsInfo: [
                    {
                      addressId: '-1425945657910',
                      deliveryChannel: 'delivery',
                      deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
                      deliveryCompany: 'Todos os CEPS',
                      deliveryIds: [
                        {
                          accountCarrierName: 'recorrenciaqa',
                          courierId: '197a56f',
                          courierName: 'Todos os CEPS',
                          dockId: '1',
                          kitItemDetails: [],
                          quantity: 1,
                          warehouseId: '1_1',
                        },
                      ],
                      deliveryWindow: null,
                      entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                      itemIndex: 0,
                      listPrice: 1160,
                      lockTTL: '10d',
                      pickupPointId: '1_VTEX-RJ',
                      pickupStoreInfo: {
                        additionalInfo: null,
                        address: null,
                        dockId: null,
                        friendlyName: null,
                        isPickupStore: false,
                      },
                      polygonName: 'region196',
                      price: 1160,
                      selectedSla: 'Normal',
                      sellingPrice: 1160,
                      shippingEstimate: '5bd',
                      shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
                      shipsTo: ['BRA'],
                      slas: [
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Normal',
                          lockTTL: '12d',
                          name: 'Normal',
                          pickupDistance: 0,
                          pickupPointId: 'store34',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1160,
                          shippingEstimate: '5bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Expressa',
                          lockTTL: '12d',
                          name: 'Expressa',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1160,
                          shippingEstimate: '5bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Quebra Kit',
                          lockTTL: '12d',
                          name: 'Quebra Kit',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1392,
                          shippingEstimate: '2bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Sob Encomenda',
                          lockTTL: '12d',
                          name: 'Sob Encomenda',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1392,
                          shippingEstimate: '32bd',
                          transitTime: '3d',
                        },
                      ],
                      transitTime: '3d',
                      versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                    },
                  ],
                  selectedAddresses: [
                    {
                      addressId: '-1425945657910',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '10',
                      country: 'BRA',
                      entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                      geoCoordinates: [],
                      neighborhood: 'Botafogo',
                      number: '518',
                      postalCode: '22250-040',
                      receiverName: 'Rodrigo Cunha',
                      reference: null,
                      state: 'RJ',
                      street: 'Praia de Botafogo',
                      versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                    },
                  ],
                  trackingHints: null,
                },
                status: 'handling',
                statusDescription: 'Preparando Entrega',
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    CurrencyDecimalDigits: 2,
                    CurrencyDecimalSeparator: ',',
                    CurrencyGroupSeparator: '.',
                    CurrencyGroupSize: 3,
                    StartsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  timeZone: 'E. South America Standard Time',
                },
                totals: [
                  { id: 'Items', name: 'Total dos Itens', value: 3290 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                  { id: 'Shipping', name: 'Total do Frete', value: 1160 },
                  { id: 'Tax', name: 'Total da Taxa', value: 0 },
                  { id: 'Change', name: 'Total das mudanças', value: -3290 },
                ],
                value: 1160,
              },
              schema: resolver(
                z
                  .object({
                    affiliateId: z
                      .string()
                      .meta({
                        description:
                          'Three letter code identifying the marketplace where the order was placed.',
                      })
                      .exactOptional(),
                    allowCancellation: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether cancelation is allowed for the order.',
                      })
                      .exactOptional(),
                    allowEdition: z
                      .boolean()
                      .meta({ description: 'Indicates whether edition is allowed for the order.' })
                      .exactOptional(),
                    approvedBy: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'User that approved the order, in case of manual approval.',
                      })
                      .exactOptional(),
                    authorizedDate: z
                      .string()
                      .meta({ description: 'Date in which the order was authorized in UTC.' })
                      .exactOptional(),
                    callCenterOperatorData: z.string().nullable().exactOptional(),
                    cancelReason: z
                      .string()
                      .nullable()
                      .meta({ description: 'Reason for cancelation.' })
                      .exactOptional(),
                    cancelledBy: z
                      .string()
                      .nullable()
                      .meta({ description: 'User that canceled the order.' })
                      .exactOptional(),
                    changesAttachment: ChangesAttachmentSchema.exactOptional(),
                    clientProfileData: ClientProfileDataSchema.exactOptional(),
                    commercialConditionData: z.string().nullable().exactOptional(),
                    creationDate: z
                      .string()
                      .nullable()
                      .meta({ description: 'Creation date.' })
                      .exactOptional(),
                    customData: z.string().nullable().exactOptional(),
                    emailTracked: z
                      .string()
                      .meta({ description: 'Email tracked.' })
                      .exactOptional(),
                    followUpEmail: z.string().exactOptional(),
                    giftRegistryData: z.string().nullable().exactOptional(),
                    hostname: z.string().exactOptional(),
                    invoiceData: z
                      .object({})
                      .nullable()
                      .meta({ description: "Information pertinent to the order's invoice." })
                      .exactOptional(),
                    invoicedDate: z
                      .string()
                      .nullable()
                      .meta({ description: 'Date in which the order was invoiced in UTC.' })
                      .exactOptional(),
                    isCheckedIn: z
                      .boolean()
                      .meta({ description: 'Indicates whether client is checked in.' })
                      .exactOptional(),
                    isCompleted: z.boolean().exactOptional(),
                    items: z
                      .array(
                        z.object({
                          additionalInfo: z
                            .object({
                              brandId: z
                                .string()
                                .meta({ description: 'Brand ID.' })
                                .exactOptional(),
                              brandName: z
                                .string()
                                .meta({ description: 'Brand name.' })
                                .exactOptional(),
                              dimension: z
                                .object({
                                  cubicweight: z
                                    .number()
                                    .meta({ description: "The item's cubic weight." })
                                    .exactOptional(),
                                  height: z
                                    .number()
                                    .meta({ description: "The item's height." })
                                    .exactOptional(),
                                  length: z
                                    .number()
                                    .meta({ description: "The item's length." })
                                    .exactOptional(),
                                  weight: z
                                    .number()
                                    .meta({ description: "The item's weight." })
                                    .exactOptional(),
                                  width: z
                                    .number()
                                    .meta({ description: "The item's width." })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Dimension of the item.' })
                                .exactOptional(),
                              offeringInfo: z
                                .string()
                                .nullable()
                                .meta({ description: 'Offering information.' })
                                .exactOptional(),
                              offeringType: z
                                .string()
                                .nullable()
                                .meta({ description: 'Offering type.' })
                                .exactOptional(),
                              offeringTypeId: z
                                .string()
                                .nullable()
                                .meta({ description: 'Offering type ID.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Additional information.' })
                            .exactOptional(),
                          attachments: z
                            .array(z.string())
                            .meta({ description: 'Array containing information on attachments.' })
                            .exactOptional(),
                          availability: z
                            .string()
                            .meta({ description: 'Availability' })
                            .exactOptional(),
                          bundleItems: z
                            .array(
                              z.object({
                                id: z
                                  .int()
                                  .meta({ description: 'Service identifier.' })
                                  .exactOptional(),
                                name: z.string().meta({ description: 'Name.' }).exactOptional(),
                                price: z
                                  .int()
                                  .meta({ description: 'Price in cents.' })
                                  .exactOptional(),
                                type: z.string().meta({ description: 'Type' }).exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'Information on services sold along with the SKU. Example: a gift package.',
                            })
                            .exactOptional(),
                          detailUrl: z
                            .string()
                            .meta({ description: 'Detail URL.' })
                            .exactOptional(),
                          ean: z
                            .string()
                            .nullable()
                            .meta({ description: 'European Article Number.' })
                            .exactOptional(),
                          id: z.string().meta({ description: 'ID.' }).exactOptional(),
                          imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                          isGift: z
                            .boolean()
                            .nullable()
                            .meta({ description: 'Indicates whether item is a gift.' })
                            .exactOptional(),
                          listPrice: z
                            .int()
                            .nullable()
                            .meta({ description: 'List price in cents.' })
                            .exactOptional(),
                          manualPrice: z
                            .int()
                            .nullable()
                            .meta({ description: 'Manual price in cents.' })
                            .exactOptional(),
                          manualPriceAppliedBy: z
                            .string()
                            .meta({
                              description:
                                'User that applied the manual price, if that is the case.',
                            })
                            .exactOptional(),
                          manufacturerCode: z
                            .string()
                            .meta({ description: 'Manufacturer code.' })
                            .exactOptional(),
                          measurementUnit: z
                            .string()
                            .meta({ description: 'Measurement unit' })
                            .exactOptional(),
                          modalType: z
                            .string()
                            .meta({ description: 'Modal type.' })
                            .exactOptional(),
                          name: z.string().meta({ description: 'Name.' }).exactOptional(),
                          parentAssemblyBinding: z
                            .string()
                            .nullable()
                            .meta({ description: 'Parent assembly binding.' })
                            .exactOptional(),
                          parentItemIndex: z
                            .int()
                            .nullable()
                            .meta({ description: 'Parent item index.' })
                            .exactOptional(),
                          preSaleDate: z
                            .string()
                            .nullable()
                            .meta({ description: 'Presale date.' })
                            .exactOptional(),
                          price: z
                            .int()
                            .nullable()
                            .meta({ description: 'Price in cents.' })
                            .exactOptional(),
                          priceDefinition: z
                            .object({
                              calculatedSellingPrice: z
                                .int()
                                .meta({ description: 'Calculated selling price in cents.' })
                                .exactOptional(),
                              sellingPrices: z
                                .array(
                                  z.object({
                                    quantity: z
                                      .int()
                                      .meta({ description: 'Quantity.' })
                                      .exactOptional(),
                                    value: z
                                      .int()
                                      .meta({ description: 'Value in cents.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Selling prices.' })
                                .exactOptional(),
                              total: z
                                .int()
                                .meta({ description: 'Total in cents.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Price information.' })
                            .exactOptional(),
                          priceTags: z
                            .array(
                              z.object({
                                identifier: z
                                  .string()
                                  .meta({ description: 'Price tag identifier.' })
                                  .exactOptional(),
                                isPercentual: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  })
                                  .exactOptional(),
                                name: z.string().meta({ description: 'Name.' }).exactOptional(),
                                rawValue: z
                                  .int()
                                  .meta({ description: 'Raw value.' })
                                  .exactOptional(),
                                value: z.int().meta({ description: 'Value.' }).exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                            })
                            .exactOptional(),
                          priceValidUntil: z
                            .string()
                            .nullable()
                            .meta({ description: 'Price expiration date and time.' })
                            .exactOptional(),
                          productCategories: z
                            .object({
                              '{ID}': z
                                .string()
                                .meta({
                                  description:
                                    'Product category corresponding to the ID in the field key.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Object, where each field is an ID from `productCategoryIds.',
                            })
                            .exactOptional(),
                          productCategoryIds: z
                            .string()
                            .meta({ description: 'Product category IDs.' })
                            .exactOptional(),
                          productId: z
                            .string()
                            .meta({ description: 'Product ID.' })
                            .exactOptional(),
                          productRefId: z
                            .string()
                            .meta({ description: 'Product Ref ID.' })
                            .exactOptional(),
                          quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                          refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                          rewardValue: z
                            .int()
                            .nullable()
                            .meta({ description: 'Reward value in cents.' })
                            .exactOptional(),
                          seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                          sellerChain: z
                            .array(z.string().meta({ description: 'Seller.' }))
                            .meta({
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            })
                            .exactOptional(),
                          sellingPrice: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            })
                            .exactOptional(),
                          skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                          tax: z
                            .int()
                            .nullable()
                            .meta({ description: 'Tax value in cents.' })
                            .exactOptional(),
                          uniqueId: z
                            .string()
                            .meta({ description: "Order's item unique ID." })
                            .exactOptional(),
                          unitMultiplier: z
                            .int()
                            .meta({ description: 'Unit multiplier' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information on each item in the order.' })
                      .exactOptional(),
                    lastChange: z
                      .string()
                      .nullable()
                      .meta({ description: 'Date of last change.' })
                      .exactOptional(),
                    lastMessage: z.string().nullable().exactOptional(),
                    marketingData: z.string().nullable().exactOptional(),
                    marketplace: MarketplaceSchema.exactOptional(),
                    marketplaceItems: z
                      .array(z.string())
                      .meta({ description: 'Marketplace items.' })
                      .exactOptional(),
                    marketplaceOrderId: z
                      .string()
                      .nullable()
                      .meta({ description: 'ID of the order in the marketplace.' })
                      .exactOptional(),
                    marketplaceServicesEndpoint: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Marketplace endpoint for post purchase communication.',
                      })
                      .exactOptional(),
                    merchantName: z
                      .string()
                      .nullable()
                      .meta({ description: 'Merchant name.' })
                      .exactOptional(),
                    openTextField: z.string().nullable().exactOptional(),
                    orderFormId: z.string().exactOptional(),
                    orderGroup: z
                      .string()
                      .nullable()
                      .meta({ description: 'Order group.' })
                      .exactOptional(),
                    orderId: z.string().meta({ description: 'Order ID.' }).exactOptional(),
                    origin: z.string().nullable().meta({ description: 'Origin.' }).exactOptional(),
                    packageAttachment: z
                      .object({
                        packages: z
                          .array(
                            z.object({
                              cfop: z
                                .string()
                                .meta({ description: 'Fiscal operation code.' })
                                .exactOptional(),
                              courier: z
                                .string()
                                .meta({
                                  description:
                                    'The name of the carrier responsible for delivering the order.',
                                })
                                .exactOptional(),
                              courierStatus: z
                                .string()
                                .meta({ description: 'Courier status.' })
                                .exactOptional(),
                              embeddedInvoice: z
                                .string()
                                .meta({ description: 'Embedded voice in XML.' })
                                .exactOptional(),
                              invoiceKey: z
                                .string()
                                .meta({ description: 'Invoice key.' })
                                .exactOptional(),
                              invoiceNumber: z
                                .string()
                                .meta({ description: 'Number that identifies the invoice.' })
                                .exactOptional(),
                              invoiceUrl: z
                                .string()
                                .nullable()
                                .meta({ description: 'Invoice URL.' })
                                .exactOptional(),
                              invoiceValue: z
                                .int()
                                .meta({ description: 'Invoice value in cents.' })
                                .exactOptional(),
                              issuanceDate: z
                                .string()
                                .meta({ description: 'Issuance date.' })
                                .exactOptional(),
                              items: z
                                .array(
                                  z.object({
                                    description: z
                                      .string()
                                      .meta({ description: 'Description.' })
                                      .exactOptional(),
                                    itemIndex: z
                                      .int()
                                      .meta({
                                        description:
                                          'Item index in reference to the position of the item in the `items` array.',
                                      })
                                      .exactOptional(),
                                    price: z
                                      .int()
                                      .meta({ description: 'Price in cents.' })
                                      .exactOptional(),
                                    quantity: z
                                      .int()
                                      .meta({ description: 'Quantity.' })
                                      .exactOptional(),
                                    unitMultiplier: z
                                      .number()
                                      .meta({ description: 'Unit multiplier.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Information on each item in the package.' })
                                .exactOptional(),
                              restitutions: z
                                .object({
                                  refund: z
                                    .object({
                                      items: z
                                        .array(
                                          z.object({
                                            itemIndex: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Item index corresponding to the position of the item in the main `items` array.',
                                              })
                                              .exactOptional(),
                                            quantity: z
                                              .int()
                                              .meta({ description: 'Quantity.' })
                                              .exactOptional(),
                                          }),
                                        )
                                        .meta({ description: 'Information on items.' })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Information on refunds.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                                })
                                .exactOptional(),
                              trackingNumber: z
                                .string()
                                .meta({
                                  description:
                                    'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                                })
                                .exactOptional(),
                              trackingUrl: z
                                .string()
                                .meta({ description: 'Tracking URL.' })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Invoice type `Output` for sales and `Input` for returns.',
                                })
                                .exactOptional(),
                              volumes: z
                                .int()
                                .meta({
                                  description: 'Quantity of packages involved in the order.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each package.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Package attachment.', examples: [{ packages: [] }] })
                      .exactOptional(),
                    paymentData: PaymentDataSchema.exactOptional(),
                    ratesAndBenefitsData: RatesAndBenefitsDataSchema.exactOptional(),
                    roundingError: z.int32().exactOptional(),
                    salesChannel: z
                      .string()
                      .nullable()
                      .meta({ description: 'Sales channel.' })
                      .exactOptional(),
                    sellerOrderId: z
                      .string()
                      .nullable()
                      .meta({ description: 'Seller order ID.' })
                      .exactOptional(),
                    sellers: z.array(SellerSchema).meta({ description: '' }).exactOptional(),
                    sequence: z
                      .string()
                      .nullable()
                      .meta({ description: 'Sequence number.' })
                      .exactOptional(),
                    shippingData: ShippingDataSchema.exactOptional(),
                    status: z
                      .string()
                      .meta({ description: 'Status in the order workflow.' })
                      .exactOptional(),
                    statusDescription: z
                      .string()
                      .meta({
                        description:
                          '`Deprecated`. Status description which is displayed on the Admin panel.',
                      })
                      .exactOptional(),
                    storePreferencesData: StorePreferencesDataSchema.exactOptional(),
                    totals: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: "Order's total ID." }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: "Order's total name." })
                            .exactOptional(),
                          value: z
                            .int32()
                            .meta({ description: "Order's total value." })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "Information on each of the order's totals." })
                      .exactOptional(),
                    value: z
                      .int32()
                      .nullable()
                      .meta({ description: 'Value in cents.' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        affiliateId: '',
                        allowCancellation: false,
                        allowEdition: false,
                        approvedBy: "Person's name",
                        authorizedDate: '2019-01-28T20:33:04+00:00',
                        callCenterOperatorData: null,
                        cancelReason: 'Explanation for cancellation',
                        cancelledBy: "Person's name",
                        changesAttachment: {
                          changesData: [
                            {
                              discountValue: 3290,
                              incrementValue: 0,
                              itemsAdded: [],
                              itemsRemoved: [
                                {
                                  id: '1234568358',
                                  name: 'Bay Max L',
                                  price: 3290,
                                  quantity: 1,
                                  unitMultiplier: null,
                                },
                              ],
                              reason: 'Blah',
                              receipt: {
                                date: '2019-02-06T20:46:04.4003606+00:00',
                                orderId: 'v5195004lux-01',
                                receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
                              },
                            },
                          ],
                          id: 'changeAttachment',
                        },
                        clientProfileData: {
                          corporateDocument: null,
                          corporateName: null,
                          corporatePhone: null,
                          customerClass: null,
                          document: '11047867702',
                          documentType: 'cpf',
                          email: 'rodrigo.cunha@vtex.com.br',
                          firstName: 'Rodrigo',
                          id: 'clientProfileData',
                          isCorporate: false,
                          lastName: 'VTEX',
                          phone: '+5521972321094',
                          stateInscription: null,
                          tradeName: null,
                          userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
                        },
                        commercialConditionData: null,
                        creationDate: '2019-01-28T20:09:43.899958+00:00',
                        customData: null,
                        emailTracked: 'a27499cad31f42b7a771ae34f57c8358@ct.vtex.com.br',
                        followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
                        giftRegistryData: null,
                        hostname: 'luxstore',
                        invoiceData: null,
                        invoicedDate: null,
                        isCheckedIn: false,
                        isCompleted: true,
                        items: [
                          {
                            additionalInfo: {
                              brandId: '2000023',
                              brandName: 'VTEX',
                              categoriesIds: '/1/',
                              commercialConditionId: '5',
                              dimension: {
                                cubicweight: 0.7031,
                                height: 15,
                                length: 15,
                                weight: 15,
                                width: 15,
                              },
                              offeringInfo: null,
                              offeringType: null,
                              offeringTypeId: null,
                              productClusterId: '135,142',
                            },
                            assemblies: [],
                            attachmentOfferings: [
                              {
                                name: 'vtex.subscription.weekly',
                                required: false,
                                schema: {
                                  'vtex.subscription.key.frequency': {
                                    Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                                    MaximumNumberOfCharacters: 7,
                                  },
                                },
                              },
                            ],
                            attachments: [],
                            bundleItems: [],
                            callCenterOperator: 'callCenterOp5473869',
                            commission: 0,
                            components: [],
                            costPrice: 52,
                            detailUrl: '/bay-max-9429485/p',
                            ean: '21394871239',
                            freightCommission: 0,
                            id: '1234568358',
                            imageUrl:
                              'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
                            isGift: false,
                            itemAttachment: { content: {}, name: null },
                            listPrice: 3290,
                            lockId: '00-v5195004lux-01',
                            manualPrice: null,
                            measurementUnit: 'un',
                            name: 'Bay Max L',
                            offerings: [],
                            params: [],
                            parentAssemblyBinding: null,
                            parentItemIndex: null,
                            preSaleDate: null,
                            price: 3290,
                            priceDefinitions: {
                              calculatedSellingPrice: 99,
                              sellingPrices: [{ quantity: 1, value: 99 }],
                              total: 99,
                            },
                            priceTags: [],
                            priceValidUntil: null,
                            productId: '9429485',
                            quantity: 1,
                            refId: 'BIGHEROBML',
                            rewardValue: 0,
                            seller: '1',
                            sellerSku: '1234568358',
                            sellingPrice: 3290,
                            serialNumbers: '3',
                            shippingPrice: null,
                            tax: 0,
                            taxCode: null,
                            uniqueId: '87F0945396994B349158C7D9C9941442',
                            unitMultiplier: 1,
                          },
                        ],
                        lastChange: '2019-02-06T20:46:11.7010747+00:00',
                        lastMessage: null,
                        marketingData: 'marketing data',
                        marketplace: {
                          baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                          isCertified: null,
                          name: 'luxstore',
                        },
                        marketplaceItems: [],
                        marketplaceOrderId: '',
                        marketplaceServicesEndpoint:
                          'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                        merchantName: null,
                        openTextField: null,
                        orderFormId: 'caae7471333e403f959fa5fd66951340',
                        orderGroup: null,
                        orderId: 'v5195004lux-01',
                        origin: 'Marketplace',
                        packageAttachment: { packages: [] },
                        paymentData: {
                          transactions: [
                            {
                              isActive: true,
                              merchantName: 'luxstore',
                              payments: [
                                {
                                  accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                                  bankIssuedInvoiceBarCodeNumber:
                                    '325349573975945245345439573421443986734065',
                                  bankIssuedInvoiceBarCodeType: 'i25',
                                  bankIssuedInvoiceIdentificationNumber:
                                    '23797770100000019003099260100022107500729050',
                                  bankIssuedInvoiceIdentificationNumberFormatted:
                                    '32534.95739 75945.24534 54395.734214 5',
                                  billingAddress: {},
                                  cardHolder: null,
                                  cardNumber: null,
                                  connectorResponses: {
                                    Message: 'logMessage',
                                    ReturnCode: '200',
                                    Tid: '94857956',
                                    authId: '857956',
                                  },
                                  cvv2: null,
                                  dueDate: '2019-02-02',
                                  expireMonth: null,
                                  expireYear: null,
                                  firstDigits: null,
                                  giftCardAsDiscount: false,
                                  giftCardCaption: null,
                                  giftCardId: null,
                                  giftCardName: null,
                                  giftCardProvider: 'presentCard',
                                  group: 'bankInvoice',
                                  id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                                  installments: 1,
                                  koinUrl: 'koinURL',
                                  lastDigits: null,
                                  parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
                                  paymentSystem: '6',
                                  paymentSystemName: 'Boleto Bancário',
                                  redemptionCode: null,
                                  referenceValue: 4450,
                                  tid: null,
                                  url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                                  value: 4450,
                                },
                              ],
                              transactionId: '418213DE29634837A63DD693A937A696',
                            },
                          ],
                        },
                        ratesAndBenefitsData: {
                          id: 'ratesAndBenefitsData',
                          rateAndBenefitsIdentifiers: [],
                        },
                        roundingError: 0,
                        salesChannel: '1',
                        sellerOrderId: '00-v5195004lux-01',
                        sellers: [
                          {
                            fulfillmentEndpoint:
                              'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
                            id: '1',
                            logo: 'https://sellersLogo/images.png',
                            name: 'Loja do Suporte',
                          },
                        ],
                        sequence: '502556',
                        shippingData: {
                          address: {
                            addressId: '-1425945657910',
                            addressType: 'residential',
                            city: 'Rio de Janeiro',
                            complement: '3',
                            country: 'BRA',
                            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                            geoCoordinates: [],
                            neighborhood: 'Botafogo',
                            number: '300',
                            postalCode: '22250-040',
                            receiverName: 'Rodrigo Cunha',
                            reference: null,
                            state: 'RJ',
                            street: 'Praia de Botafogo',
                            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                          },
                          id: 'shippingData',
                          logisticsInfo: [
                            {
                              addressId: '-1425945657910',
                              deliveryChannel: 'delivery',
                              deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
                              deliveryCompany: 'Todos os CEPS',
                              deliveryIds: [
                                {
                                  accountCarrierName: 'recorrenciaqa',
                                  courierId: '197a56f',
                                  courierName: 'Todos os CEPS',
                                  dockId: '1',
                                  kitItemDetails: [],
                                  quantity: 1,
                                  warehouseId: '1_1',
                                },
                              ],
                              deliveryWindow: null,
                              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                              itemIndex: 0,
                              listPrice: 1160,
                              lockTTL: '10d',
                              pickupPointId: '1_VTEX-RJ',
                              pickupStoreInfo: {
                                additionalInfo: null,
                                address: null,
                                dockId: null,
                                friendlyName: null,
                                isPickupStore: false,
                              },
                              polygonName: 'region86',
                              price: 1160,
                              selectedSla: 'Normal',
                              sellingPrice: 1160,
                              shippingEstimate: '5bd',
                              shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
                              shipsTo: ['BRA'],
                              slas: [
                                {
                                  deliveryChannel: 'delivery',
                                  deliveryWindow: null,
                                  id: 'Normal',
                                  lockTTL: '12d',
                                  name: 'Normal',
                                  pickupDistance: 0,
                                  pickupPointId: 'store45',
                                  pickupStoreInfo: {
                                    additionalInfo: null,
                                    address: null,
                                    dockId: null,
                                    friendlyName: null,
                                    isPickupStore: false,
                                  },
                                  polygonName: 'region45',
                                  price: 1160,
                                  shippingEstimate: '5bd',
                                  transitTime: '3d',
                                },
                                {
                                  deliveryChannel: 'delivery',
                                  deliveryWindow: null,
                                  id: 'Expressa',
                                  lockTTL: '12d',
                                  name: 'Expressa',
                                  pickupDistance: 0,
                                  pickupPointId: 'store45',
                                  pickupStoreInfo: {
                                    additionalInfo: null,
                                    address: null,
                                    dockId: null,
                                    friendlyName: null,
                                    isPickupStore: false,
                                  },
                                  polygonName: 'region45',
                                  price: 1160,
                                  shippingEstimate: '5bd',
                                  transitTime: '3d',
                                },
                                {
                                  deliveryChannel: 'delivery',
                                  deliveryWindow: null,
                                  id: 'Quebra Kit',
                                  lockTTL: '12d',
                                  name: 'Quebra Kit',
                                  pickupDistance: 0,
                                  pickupPointId: 'store45',
                                  pickupStoreInfo: {
                                    additionalInfo: null,
                                    address: null,
                                    dockId: null,
                                    friendlyName: null,
                                    isPickupStore: false,
                                  },
                                  polygonName: 'region45',
                                  price: 1392,
                                  shippingEstimate: '2bd',
                                  transitTime: '3d',
                                },
                                {
                                  deliveryChannel: 'delivery',
                                  deliveryWindow: null,
                                  id: 'Sob Encomenda',
                                  lockTTL: '12d',
                                  name: 'Sob Encomenda',
                                  pickupDistance: 0,
                                  pickupPointId: 'store45',
                                  pickupStoreInfo: {
                                    additionalInfo: null,
                                    address: null,
                                    dockId: null,
                                    friendlyName: null,
                                    isPickupStore: false,
                                  },
                                  polygonName: 'region45',
                                  price: 1392,
                                  shippingEstimate: '32bd',
                                  transitTime: '3d',
                                },
                              ],
                              transitTime: '3d',
                              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                            },
                          ],
                          selectedAddresses: [
                            {
                              addressId: '-1425945657910',
                              addressType: 'residential',
                              city: 'Rio de Janeiro',
                              complement: '10',
                              country: 'BRA',
                              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                              geoCoordinates: [],
                              neighborhood: 'Botafogo',
                              number: '518',
                              postalCode: '22250-040',
                              receiverName: 'Rodrigo Cunha',
                              reference: null,
                              state: 'RJ',
                              street: 'Praia de Botafogo',
                              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                            },
                          ],
                          trackingHints: null,
                        },
                        status: 'handling',
                        statusDescription: 'Preparando Entrega',
                        storePreferencesData: {
                          countryCode: 'BRA',
                          currencyCode: 'BRL',
                          currencyFormatInfo: {
                            CurrencyDecimalDigits: 2,
                            CurrencyDecimalSeparator: ',',
                            CurrencyGroupSeparator: '.',
                            CurrencyGroupSize: 3,
                            StartsWithCurrencySymbol: true,
                          },
                          currencyLocale: 1046,
                          currencySymbol: 'R$',
                          timeZone: 'E. South America Standard Time',
                        },
                        totals: [
                          { id: 'Items', name: 'Total dos Itens', value: 3290 },
                          { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                          { id: 'Shipping', name: 'Total do Frete', value: 1160 },
                          { id: 'Tax', name: 'Total da Taxa', value: 0 },
                          { id: 'Change', name: 'Total das mudanças', value: -3290 },
                        ],
                        value: 1160,
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get order',
      tags: ['Orders'],
    }),
    validator(
      'param',
      z.object({ orderId: z.string().meta({ examples: ['1172452900788-01 or seq501456'] }) }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    describeRoute({
      deprecated: false,
      description:
        'You should use this endpoint to cancel an order by its order identification number (the `orderId`).\n\nA common scenario is one where the seller has a problem with the order fulfillment and needs to request the order cancellation to the marketplace. To do this, the seller would need to make this request, passing the `orderId` in the URL.\n\nYou should expect a response with the date when the notification was received, the orderId, and a receipt protocol code.\n\nBe aware that if the order status is already `Invoiced`, the order can only be canceled if—before using this request—you send a return invoice through the [Order Invoice Notification endpoint](https://developers.vtex.com/reference/invoice#invoicenotification).\n\r\n\r> The `Cancel order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
      operationId: 'CancelOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    date: z
                      .string()
                      .meta({ description: 'Date and time when the notification was received.' })
                      .exactOptional(),
                    orderId: z
                      .string()
                      .meta({ description: 'Identification of the order in the seller.' })
                      .exactOptional(),
                    receipt: z
                      .string()
                      .meta({
                        description: 'Protocol code generated by the update. It may be `null`.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        date: '2014-02-07T15:22:56.7612218-02:00',
                        orderId: '123543123',
                        receipt: '38e0e47da2934847b489216d208cfd91',
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
        '403': { description: 'The credentials are not enabled to access the service.' },
        '404': { description: 'Value not found.' },
        '429': { description: 'Too many requests.' },
      },
      summary: 'Cancel order',
      tags: ['Orders'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        reason: z
          .string()
          .default('Unexpected stock shortage')
          .meta({ description: 'Reason for cancelling the order.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    describeRoute({
      deprecated: false,
      description:
        "\r\n> Timeout settings\r\n>\r\n> This is a synchronous API, which means the application requests data and waits until a value is returned. This behavior can cause timeout errors; to avoid them, we recommend setting the timeout in 20 seconds.\r\n\r\n This request allows [changing an order](https://help.vtex.com/en/tutorial/changing-items-from-a-completed-order--tutorials_190) by:\n\r- Adding items to an order\n\r- Removing items from an order\n\r- Applying discounts to the total value of the order\n\r- Incrementing the total value of the order. \n\nIn those scenarios of order changes, it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a partial invoice scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\r\n\rThis action can only be done for orders in these status:\n\r- `handling`\n\r- `waiting-for-fulfillment` \n\r\n\r> The `Change order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
      operationId: 'RegisterChange',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2019-02-08T13:54:33.6868469+00:00',
                orderId: 'v502538llux-01',
                receipt: '535d4581-a2a2-4fd2-a206-1c61eae91b1e',
              },
              schema: resolver(RegisterChangeSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Register change on order',
      tags: ['Orders'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', RegisterChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    describeRoute({
      deprecated: false,
      description: 'List all order conversations of an order by its order ID.',
      operationId: 'GetConversation',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  attachmentNames: ['attachments439505'],
                  body: '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml" style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important;"> <head> <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <meta name="viewport" content="width=device-width, initial-scale=1.0"/> <title>recorrenciaqa</title> <!--[if gte mso 9]> <xml> <o:OfficeDocumentSettings> <o:AllowPNG/> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> <![endif]--> <style> a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; } </style> <style> @media (max-width: 600px) { img { max-width: 100% !important; height: auto !important; } } </style> <style> @media screen and (min-width: 30em) { .ph4-ns { padding-left: 2rem !important; padding-right: 2rem !important; } .mv4-ns { margin-top: 2rem !important; margin-bottom: 2rem !important; } } </style> </head> <body style="-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; box-sizing: border-box; width: 100%; height: 100%; margin: 0; padding: 0; background: #f1f1f1 !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table width="100%" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; margin: 0; padding: 0; background: #f1f1f1; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; width: 100%; height: 100%; line-height: 100% !important;"> <tr style="box-sizing: border-box !important;"> <td align="left" valign="top" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;"> <table class="mv4-ns" width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="box-sizing: border-box; max-width: 40rem; width: 100%; background-color: #fff; border-collapse: collapse; border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" bgcolor="#fff"> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; border-bottom-style: solid; border-bottom-width: 1px; border-color: #eee; width: 100%; padding-bottom: 2rem; text-align: center !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="center"> <div style="box-sizing: border-box; width: 8rem; margin-bottom: 1rem; margin-top: 2rem; margin-right: auto; margin-left: auto !important;"> <a href="http://.com.br" style="box-sizing: border-box !important;"> <img alt="" border="0" width="auto" src="http://licensemanager.vtex.com.br/api/site/pub/accounts/9ddcfba5-3855-49ec-b61e-b2847b9314cc/logos/show" style="vertical-align: top; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100%; border: none; max-height: 80px !important;"> </img></a> </div> <h1 style="margin: 0; font-size: 50px; line-height: 58px; box-sizing: border-box !important;">Seu pagamento foi aprovado.</h1> <div style="box-sizing: border-box; color: #777; margin-top: .5rem !important;"> Referente ao Pedido <span style="font-weight: 700 !important;">#1305371685465-01</span> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100% !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <div style="box-sizing: border-box; margin-top: 2rem !important;"> <p style="box-sizing: border-box !important;">    Olá, jose.     Estamos providenciando a emissão da Nota Fiscal do seu pedido e o envio do seu produto.  </p> </div> </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; width: 100%; padding-bottom: 2rem; padding-top: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <h3 style="font-size: 20px; line-height: 36px; text-transform: uppercase; letter-spacing: 1.2pt; font-weight: 300; margin-top: 16px; box-sizing: border-box; margin: 0 !important;">Pagamento</h3>    <div style="box-sizing: border-box; line-height: 1.5; font-size: 1.25rem !important;"> Visa  final 1111  <br/>R$ 3,99  à vista  </div>     </td> </tr> <tr style="box-sizing: border-box !important;"> <td class="ph4-ns" style="font-size: 14px; line-height: 20px; box-sizing: border-box; border-collapse: collapse; text-align: left; border-top-style: solid; border-top-width: 1px; border-color: #eee; padding-top: 1rem; padding-bottom: 1rem !important; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif;" align="left"> <p style="box-sizing: border-box !important;"> Atenciosamente,<br/>Equipe recorrenciaqa </p> </td> </tr> </table> </td> </tr> </table> </body> </html>',
                  date: '2023-01-23T09:23:31.0000000+00:00',
                  firstWords: 'Your payment has been aproved and we are waiting for...',
                  from: {
                    aliasMaskType: 0,
                    conversationRelatedTo: '1305371685465-01',
                    conversationSubject: 'oms',
                    email: 'noreply@store.com.br',
                    emailAlias: 'noreply@vtexcommerce.com.br-9814872b.ct.store.com.br',
                    name: 'no reply',
                    role: 'null',
                  },
                  hasAttachment: false,
                  id: '2023-01-23t09-23-08_619a80a05aa34efb982b309c7a1910e3',
                  subject: 'Your payment has been aproved.',
                  to: [
                    {
                      aliasMaskType: 0,
                      conversationRelatedTo: '1305371685465-01',
                      conversationSubject: 'oms',
                      email: 'customer.name@email.com',
                      emailAlias: '64d8bd8dbe5c4e7b93b8b3c237e50be1@ct.name.com.br',
                      name: 'Mary John',
                      role: 'Customer',
                    },
                  ],
                },
              ],
              schema: resolver(z.array(GetConversationSchema)),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'close', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Mon, 13 Feb 2017 15:25:24 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: { 'text/plain': { example: 'omsapi-v1.5.135', schema: { type: 'string' } } },
            },
          },
        },
      },
      summary: 'Retrieve order conversation',
      tags: ['Conversation'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'query',
      z.object({
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    describeRoute({
      deprecated: false,
      description: 'Add a Log in Interactions Order Array.',
      operationId: 'AddLog',
      responses: { '200': { description: 'OK' } },
      summary: 'Add log in orders',
      tags: ['Orders'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', AddLogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    describeRoute({
      deprecated: false,
      description:
        "Entering the [invoice in the order](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/2WgQrlHTyVo4hLjhUs1LMT) is a required step for its [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196#order-status-details) to change to Invoiced - a sign that the order has been successfully completed. Remember that once an order is read as invoiced by the system, this status cannot be changed. \n\nThe total value of the order will be updated after the insertion of the invoice, even when there's a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\nWe strongly recommend that you always send the object of the invoiced items. With this practice, rounding errors will be avoided. \n\nWhen returning items, an input invoice must be sent through this call. For that, the `type` field should be filled in with `input`. \n\nIt is not allowed to use the same `invoiceNumber` in more than one request to the Order Invoice Notification endpoint.\n\nFor marketplace integrations: once the order is invoiced, the seller should use this request to send the invoice information to the marketplace. Be aware that this endpoint is also used by the seller to send the order tracking information. This, however, should be done in a separate moment, once the seller has the tracking information.  \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).\n\r\n\r> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'InvoiceNotification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    date: z
                      .string()
                      .meta({ description: 'Date and time when the notification was received.' })
                      .exactOptional(),
                    orderId: z
                      .string()
                      .meta({ description: 'Identification of the order in the seller.' })
                      .exactOptional(),
                    receipt: z
                      .string()
                      .meta({
                        description: 'Protocol code generated by the update. It may be `null`.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        date: '2014-02-07T15:22:56.7612218-02:00',
                        orderId: '123543123',
                        receipt: '38e0e47da2934847b489216d208cfd91',
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Order invoice notification',
      tags: ['Invoice'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    validator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    describeRoute({
      deprecated: false,
      description:
        'Update a given order, adding its tracking number to its [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe).\n\r\n\rAfter using this call to add a tracking number to an order, you can use the [Update order tracking status](https://developers.vtex.com/vtex-rest-api/reference/tracking#updatetrackingstatus) API request to add tracking events.\n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).',
      operationId: 'Updatepartialinvoice.SendTrackingNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2019-02-08T13:16:13.4617653+00:00',
                orderId: '00-v5195004lux-01',
                receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
              },
              schema: resolver(UpdatepartialinvoiceSendTrackingNumberSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: "Update order's partial invoice (send tracking number)",
      tags: ['Invoice'],
    }),
    validator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', UpdatepartialinvoiceSendTrackingNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint sends a tracking event to an order that already has a tracking number registered to its invoice.\n\r\n\rThis request is not meant to send tracking number and URL to the invoice. If you wish to send tracking number and URL to an order, use the [Update order's partial invoice API request](https://developers.vtex.com/docs/api-reference/orders-api#patch-/api/oms/pvt/orders/-orderId-/invoice/-invoiceNumber-). You can also learn more about [Partial invoice](https://help.vtex.com/en/tracks/partial-invoices--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenarios. \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).",
      operationId: 'UpdateTrackingStatus',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                date: '2017-03-29T18:04:31.0521233+00:00',
                orderId: 'v501245lspt-01',
                receipt: 'f67d33a8029c42ce9a8f07fc17f54449',
              },
              schema: resolver(UpdateTrackingStatusSchema),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '116', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Wed, 29 Mar 2017 18:05:00 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: { 'text/plain': { example: 'omsapi-v1.5.143', schema: { type: 'string' } } },
            },
          },
        },
      },
      summary: 'Update order tracking status',
      tags: ['Tracking'],
    }),
    validator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', UpdateTrackingStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves transaction details by order ID. All events in the transaction will be registered in this call's response body. \n\nIn scenarios of [order changes](https://developers.vtex.com/vtex-rest-api/reference/registerchange), it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic.",
      operationId: 'GetPaymenttransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                isActive: true,
                merchantName: 'LUXSTORE',
                payments: [
                  {
                    cardHolder: null,
                    cardNumber: null,
                    connectorResponses: {
                      Message: 'logMessage',
                      ReturnCode: '200',
                      Tid: '101770752',
                      authId: '170852',
                    },
                    cvv2: null,
                    dueDate: null,
                    expireMonth: null,
                    expireYear: null,
                    firstDigits: '412341',
                    giftCardCaption: null,
                    giftCardId: null,
                    giftCardName: null,
                    group: 'creditCard',
                    id: '721CBE1090324D12ABE301FE33DE775A',
                    installments: 1,
                    lastDigits: '4123',
                    paymentSystem: '4',
                    paymentSystemName: 'Mastercard',
                    redemptionCode: null,
                    referenceValue: 10150,
                    tid: '101770752',
                    url: null,
                    value: 10150,
                  },
                ],
                status: 'Finished',
                transactionId: 'CB452D77E7D04099A4DB0479087B1D2C',
              },
              schema: resolver(GetPaymenttransactionSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve payment transaction',
      tags: ['Payment'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    describeRoute({
      deprecated: false,
      description:
        'Send a payment notification of a given order, by order ID.\n\r\n\r> The `Notify payment` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
      operationId: 'SendPaymentNotification',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad request.' },
        '403': { description: 'The credentials are not enabled to access the service.' },
        '404': { description: 'Value not found.' },
        '429': { description: 'Too many requests.' },
      },
      summary: 'Send payment notification',
      tags: ['Payment'],
    }),
    validator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        paymentId: z.string().meta({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    describeRoute({
      deprecated: false,
      description:
        "Changes the status of an order to indicate that it is in `handling`.\n\r\n\r> Expect a `status 204` response with no content in case of a successful request. The store must validate this response to retry the call if the response differs from the `204` code, making this flow the store's responsibility. This endpoint can also respond with `status 500`. \n\r\n\r> The `Change order workflow status` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
      operationId: 'StartHandling',
      responses: {
        '204': { description: '[No content](https://httpstatuses.com/204)' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    error: z
                      .object({
                        code: z
                          .string()
                          .meta({
                            description: 'Error code in the Order Management System',
                            examples: ['OMS003'],
                          })
                          .exactOptional(),
                        exception: z
                          .string()
                          .nullable()
                          .meta({ description: 'Exception', examples: [null] })
                          .exactOptional(),
                        message: z
                          .string()
                          .meta({
                            description: 'Error message',
                            examples: ['Acesso não autorizado'],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object containing the error information' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Root object',
                    examples: [
                      { error: { code: '1', exception: null, message: 'Acesso não autorizado' } },
                    ],
                  }),
              ),
            },
          },
          description: '[Unauthorized](https://httpstatuses.com/401)',
        },
        '403': { description: '[Forbidden](https://httpstatuses.com/403)' },
        '404': { description: '[Not found](https://httpstatuses.com/404)' },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    error: z
                      .object({
                        code: z
                          .string()
                          .meta({
                            description: 'Error code in the Order Management System',
                            examples: ['OMS003'],
                          })
                          .exactOptional(),
                        exception: z
                          .string()
                          .nullable()
                          .meta({ description: 'Exception', examples: [null] })
                          .exactOptional(),
                        message: z
                          .string()
                          .meta({
                            description: 'Error message',
                            examples: [
                              'Order status should be ready-for-handling to perform this action',
                            ],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object containing the error information' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Root object',
                    examples: [
                      {
                        error: {
                          code: 'OMS003',
                          exception: null,
                          message:
                            'Order status should be ready-for-handling to perform this action',
                        },
                      },
                    ],
                  }),
              ),
            },
          },
          description: '[Conflict](https://httpstatuses.com/409)',
        },
        '429': { description: '[Too many requests](https://httpstatuses.com/429)' },
      },
      summary: 'Start handling order',
      tags: ['Orders'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders',
    describeRoute({
      deprecated: false,
      description:
        'Lists all orders from a given client, filtering by their email. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.',
      operationId: 'Userorderslist',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                facets: [],
                list: [
                  {
                    ShippingEstimatedDate: '2019-02-04T20:33:46+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: '2019-01-28T20:33:04+00:00',
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2019-01-28T20:09:43+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store Seu pedido foi alterado! Pedido realizado em: 28/01/2019 Olá, Rodrigo. Seu pedido foi alterado. Seguem informações abaixo: ',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502556llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Boleto Bancário',
                    salesChannel: '1',
                    sequence: '502556',
                    status: 'handling',
                    statusDescription: 'Preparando Entrega',
                    totalItems: 1,
                    totalValue: 1160,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2018-08-28T17:42:40+00:00',
                    currencyCode: 'BRL',
                    items: null,
                    lastMessageUnread:
                      ' Lux Store 96 Seu pedido foi cancelado. Referente ao Pedido #v502449llux-02 Resumo Itens R$ 1.178,98 Entrega R$ 6,90 Total R$ 1.185,88',
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: null,
                    orderId: 'v502449llux-02',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: 'Promissory',
                    salesChannel: '1',
                    sequence: '502452',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 12,
                    totalValue: 118588,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2018-08-28T17:42:28.9171556+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Mangueira Reservatório Ao Cavalete',
                        ean: null,
                        id: '195',
                        price: 7390,
                        productId: '134',
                        quantity: 1,
                        refId: 'TE3121110',
                        seller: '1',
                        sellingPrice: 7390,
                      },
                      {
                        description: 'Mangueira Filtro',
                        ean: null,
                        id: '238',
                        price: 5190,
                        productId: '162',
                        quantity: 1,
                        refId: 'XC459N610CA',
                        seller: '1',
                        sellingPrice: 5190,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v502449llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '502449',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 0,
                    totalValue: 21526180,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2017-07-29T19:24:20.7444363+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2017-07-25T23:17:36.7963248+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Aquecedor Britania 1500 Branco',
                        ean: '1235567890143',
                        id: '1234568212',
                        price: 35599,
                        productId: '1000200',
                        quantity: 1,
                        refId: 'branquinho',
                        seller: '1',
                        sellingPrice: 35599,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v502058llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '502058',
                    status: 'invoiced',
                    statusDescription: 'Faturado',
                    totalItems: 0,
                    totalValue: 35599,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2017-06-27T13:59:49.7705236+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2017-06-26T16:57:58.9986524+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Boneco do Mário',
                        ean: 'bonecomario',
                        id: '1234568183',
                        price: 150363,
                        productId: '1000257',
                        quantity: 1,
                        refId: 'bonecomario',
                        seller: '1',
                        sellingPrice: 150363,
                      },
                      {
                        description: 'Camiseta GG',
                        ean: null,
                        id: '1234567894',
                        price: 899,
                        productId: '1000187',
                        quantity: 1,
                        refId: 'abc1234',
                        seller: '1',
                        sellingPrice: 899,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v501538llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '501538',
                    status: 'invoiced',
                    statusDescription: 'Faturado',
                    totalItems: 0,
                    totalValue: 151262,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2016-12-02T08:00:00+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2016-11-21T19:57:54.0415289+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Camiseta GG',
                        ean: null,
                        id: '1234567894',
                        price: 899,
                        productId: '1000187',
                        quantity: 2,
                        refId: 'abc1234',
                        seller: '1',
                        sellingPrice: 899,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v501020llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '501020',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 0,
                    totalValue: 3190,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2016-10-10T14:23:17.1897068+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2016-10-10T17:19:30.8562035+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description:
                          'SMARTPHONE SAMSUNG GALAXY S7 FLAT SM-G930FZDLZTO 32GB DOURADO TELA 5.1" 4G CÂMERA 12 MP',
                        ean: null,
                        id: '1234568028',
                        price: 299000,
                        productId: '1000203',
                        quantity: 1,
                        refId: 'testefnac',
                        seller: '1',
                        sellingPrice: 299000,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v500973llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '500973',
                    status: 'handling',
                    statusDescription: 'Preparando Entrega',
                    totalItems: 0,
                    totalValue: 299900,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: '2016-10-10T14:13:34.4927265+00:00',
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2016-10-10T17:07:59.0889392+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Camiseta GG',
                        ean: null,
                        id: '1234567894',
                        price: 899,
                        productId: '1000187',
                        quantity: 1,
                        refId: 'abc1234',
                        seller: '1',
                        sellingPrice: 899,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v500970llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '500970',
                    status: 'invoiced',
                    statusDescription: 'Faturado',
                    totalItems: 0,
                    totalValue: 1799,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2016-08-17T18:35:04.8659804+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Botin Futbol Adidas 11Questra Fg Cesped Hombre Absolut - M',
                        ean: 'absolutm',
                        id: '549',
                        price: 1000,
                        productId: '9',
                        quantity: 1,
                        refId: null,
                        seller: '1',
                        sellingPrice: 1000,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v500890llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '500890',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 0,
                    totalValue: 1000,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                  {
                    ShippingEstimatedDate: null,
                    ShippingEstimatedDateMax: null,
                    ShippingEstimatedDateMin: null,
                    affiliateId: '',
                    authorizedDate: null,
                    callCenterOperatorName: null,
                    clientName: 'Cunha VTEX',
                    creationDate: '2016-07-29T00:20:47.7736718+00:00',
                    currencyCode: null,
                    items: [
                      {
                        description: 'Rooibos Lavanda - Pouch - 50gr',
                        ean: '198',
                        id: '98',
                        price: 5200,
                        productId: '1000025',
                        quantity: 1,
                        refId: '10098',
                        seller: '1',
                        sellingPrice: 5200,
                      },
                    ],
                    lastMessageUnread: null,
                    listId: null,
                    listType: null,
                    marketPlaceOrderId: '',
                    orderId: 'v500838llux-01',
                    orderIsComplete: true,
                    origin: 'Marketplace',
                    paymentNames: null,
                    salesChannel: '1',
                    sequence: '500838',
                    status: 'canceled',
                    statusDescription: 'Cancelado',
                    totalItems: 0,
                    totalValue: 6200,
                    workflowInErrorState: false,
                    workflowInRetry: false,
                  },
                ],
                paging: { currentPage: 1, pages: 10, perPage: 2, total: 19 },
                stats: {
                  stats: {
                    totalItems: {
                      Count: 19,
                      Facets: {},
                      Max: 0,
                      Mean: 0,
                      Min: 0,
                      Missing: 0,
                      StdDev: 0,
                      Sum: 0,
                      SumOfSquares: 0,
                    },
                    totalValue: {
                      Count: 19,
                      Facets: {},
                      Max: 0,
                      Mean: 0,
                      Min: 0,
                      Missing: 0,
                      StdDev: 0,
                      Sum: 0,
                      SumOfSquares: 0,
                    },
                  },
                },
              },
              schema: resolver(UserorderslistSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: "Retrieve user's orders",
      tags: ['User orders'],
    }),
    validator(
      'query',
      z.object({
        clientEmail: z.string().meta({ examples: ['customer@mail.com'] }),
        page: z.string().meta({ examples: ['15'] }),
        per_page: z.string().meta({ examples: ['15'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders/:orderId',
    describeRoute({
      deprecated: false,
      description:
        "Lists all details from a user's order, through client's perspective. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.",
      operationId: 'Userorderdetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                affiliateId: 'GHB',
                allowCancellation: true,
                allowEdition: false,
                authorizedDate: '2019-01-28T20:33:04+00:00',
                callCenterOperatorData: null,
                cancelReason: 'The size was too big.',
                cancellationData: {
                  CancellationDate: '2022-10--05T15:40:33',
                  Reason: 'Item was too big in the client.',
                  RequestedByPaymentNotification: false,
                  RequestedBySellerNotification: false,
                  RequestedBySystem: false,
                  RequestedByUser: true,
                },
                changesAttachment: {
                  changesData: [
                    {
                      discountValue: 3290,
                      incrementValue: 0,
                      itemsAdded: [],
                      itemsRemoved: [
                        {
                          id: '1234568358',
                          name: 'Bay Max L',
                          price: 3290,
                          quantity: 1,
                          unitMultiplier: null,
                        },
                      ],
                      reason: 'Blah',
                      receipt: {
                        date: '2019-02-06T20:46:04.4003606+00:00',
                        orderId: 'v502556llux-01',
                        receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
                      },
                    },
                  ],
                  id: 'changeAttachment',
                },
                checkedInPickupPointId: 'storeNameExample_901',
                clientPreferencesData: { locale: 'en-US', optinNewsLetter: false },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '11047867702',
                  documentType: 'cpf',
                  email: 'rodrigo.cunha@vtex.com.br',
                  firstName: 'Rodrigo',
                  id: 'clientProfileData',
                  isCorporate: false,
                  lastName: 'Cunha',
                  phone: '+5521972321094',
                  stateInscription: null,
                  tradeName: null,
                  userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
                },
                commercialConditionData: null,
                creationDate: '2019-01-28T20:09:43.899958+00:00',
                customData: null,
                followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
                giftRegistryData: null,
                hostname: 'luxstore',
                invoiceData: null,
                invoicedDate: null,
                isCheckedIn: false,
                isCompleted: true,
                itemMetadata: {
                  Items: [
                    {
                      AssemblyOptions: [
                        {
                          Composition: {},
                          Id: 'vtex.subscription.plan-ana',
                          InputValues: {
                            'vtex.subscription.key.frequency': {
                              Domain: ['4 month', '1 month'],
                              MaximumNumberOfCharacters: 8,
                            },
                          },
                          Name: 'vtex.subscription.plan-ana',
                          Required: false,
                        },
                      ],
                      DetailUrl: '/catfood/p',
                      Ean: '43673557',
                      Id: '18',
                      ImageUrl:
                        'http://store.vteximg.com.br/ids/155392-55-55/AlconKOI.jpg?v=635918402228600000',
                      Name: 'Cat food',
                      ProductId: '6',
                      RefId: '105',
                      Seller: '1',
                      SkuName: 'Cat food',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000023',
                      brandName: 'VTEX',
                      categoriesIds: '/1/',
                      commercialConditionId: '5',
                      dimension: {
                        cubicweight: 0.7031,
                        height: 15,
                        length: 15,
                        weight: 15,
                        width: 15,
                      },
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                      productClusterId: '135,142',
                    },
                    assemblies: [],
                    attachmentOfferings: [
                      {
                        name: 'vtex.subscription.weekly',
                        required: false,
                        schema: {
                          'vtex.subscription.key.frequency': {
                            Domain: ['1 week', ' 2 week', ' 3 week', ' 4 week'],
                            MaximumNumberOfCharacters: 7,
                          },
                        },
                      },
                    ],
                    attachments: [],
                    bundleItems: [],
                    callCenterOperator: 'callCenterOp5473869',
                    commission: 0,
                    components: [],
                    costPrice: 52,
                    detailUrl: '/bay-max-9429485/p',
                    ean: '3256873',
                    freightCommission: 0,
                    id: '1234568358',
                    imageUrl:
                      'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
                    isGift: false,
                    itemAttachment: { content: {}, name: null },
                    listPrice: 3290,
                    lockId: '00-v502556llux-01',
                    manualPrice: null,
                    measurementUnit: 'un',
                    name: 'Bay Max L',
                    offerings: [],
                    params: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 3290,
                    priceDefinitions: {
                      calculatedSellingPrice: 99,
                      sellingPrices: [{ quantity: 1, value: 99 }],
                      total: 99,
                    },
                    priceTags: [],
                    priceValidUntil: null,
                    productId: '9429485',
                    quantity: 1,
                    refId: 'BIGHEROBML',
                    rewardValue: 0,
                    seller: '1',
                    sellerSku: '1234568358',
                    sellingPrice: 3290,
                    serialNumbers: '3',
                    shippingPrice: null,
                    tax: 0,
                    taxCode: null,
                    uniqueId: '87F0945396994B349158C7D9C9941442',
                    unitMultiplier: 1,
                  },
                ],
                lastChange: '2019-02-06T20:46:11.7010747+00:00',
                lastMessage: null,
                marketingData: {
                  coupon: 'sale',
                  id: 'marketingData',
                  marketingTags: ['vtex-subscription'],
                  utmCampaign: 'christmas',
                  utmMedium: 'utm medium name',
                  utmPartner: 'utm partner name',
                  utmSource: 'fb',
                  utmiCampaign: ' ',
                  utmiPart: ' ',
                  utmipage: ' ',
                },
                marketplace: {
                  baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                  isCertified: null,
                  name: 'luxstore',
                },
                marketplaceItems: [],
                marketplaceOrderId: '',
                marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                merchantName: 'luxstore',
                openTextField: null,
                orderFormId: 'caae7471333e403f959fa5fd66951340',
                orderGroup: 'v502556lspt',
                orderId: '1172452900788-01',
                origin: 'Marketplace',
                packageAttachment: { packages: [] },
                paymentData: {
                  giftCards: [],
                  transactions: [
                    {
                      isActive: true,
                      merchantName: 'luxstore',
                      payments: [
                        {
                          accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                          bankIssuedInvoiceBarCodeNumber:
                            '325349573975945245345439573421443986734065',
                          bankIssuedInvoiceBarCodeType: 'i25',
                          bankIssuedInvoiceIdentificationNumber:
                            '23797770100000019003099260100022107500729050',
                          bankIssuedInvoiceIdentificationNumberFormatted:
                            '32534.95739 75945.24534 54395.734214 5',
                          billingAddress: {},
                          cardHolder: null,
                          cardNumber: null,
                          connectorResponses: {
                            Message: 'logMessage',
                            ReturnCode: '200',
                            Tid: '94857956',
                            authId: '857956',
                          },
                          cvv2: null,
                          dueDate: '2019-02-02',
                          expireMonth: null,
                          expireYear: null,
                          firstDigits: null,
                          giftCardAsDiscount: false,
                          giftCardCaption: null,
                          giftCardId: null,
                          giftCardName: null,
                          giftCardProvider: 'presentCard',
                          group: 'bankInvoice',
                          id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                          installments: 1,
                          koinUrl: 'koinURL',
                          lastDigits: null,
                          parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
                          paymentSystem: '6',
                          paymentSystemName: 'Boleto Bancário',
                          redemptionCode: null,
                          referenceValue: 4450,
                          tid: null,
                          url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                          value: 4450,
                        },
                      ],
                      transactionId: '418213DE29634837A63DD693A937A696',
                    },
                  ],
                },
                ratesAndBenefitsData: {
                  id: 'ratesAndBenefitsData',
                  rateAndBenefitsIdentifiers: [],
                },
                roundingError: 0,
                salesChannel: '1',
                sellerOrderId: '00-v502556llux-01',
                sellers: [
                  {
                    fulfillmentEndpoint:
                      'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
                    id: '1',
                    logo: 'https://sellersLogo/images.png',
                    name: 'Lux Store',
                  },
                ],
                sequence: '502556',
                shippingData: {
                  address: {
                    addressId: '-1425945657910',
                    addressType: 'residential',
                    city: 'Rio de Janeiro',
                    complement: '10',
                    country: 'BRA',
                    entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                    geoCoordinates: [],
                    neighborhood: 'Botafogo',
                    number: '518',
                    postalCode: '22250-040',
                    receiverName: 'Rodrigo Cunha',
                    reference: null,
                    state: 'RJ',
                    street: 'Praia de Botafogo',
                    versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                  },
                  id: 'shippingData',
                  logisticsInfo: [
                    {
                      addressId: '-1425945657910',
                      deliveryChannel: 'delivery',
                      deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
                      deliveryCompany: 'Todos os CEPS',
                      deliveryIds: [
                        {
                          accountCarrierName: 'recorrenciaqa',
                          courierId: '197a56f',
                          courierName: 'Todos os CEPS',
                          dockId: '1',
                          kitItemDetails: [],
                          quantity: 1,
                          warehouseId: '1_1',
                        },
                      ],
                      deliveryWindow: null,
                      entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                      itemIndex: 0,
                      listPrice: 1160,
                      lockTTL: '10d',
                      pickupPointId: '1_VTEX-RJ',
                      pickupStoreInfo: {
                        additionalInfo: null,
                        address: null,
                        dockId: null,
                        friendlyName: null,
                        isPickupStore: false,
                      },
                      polygonName: null,
                      price: 1160,
                      selectedSla: 'Normal',
                      sellingPrice: 1160,
                      shippingEstimate: '5bd',
                      shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
                      shipsTo: ['BRA'],
                      slas: [
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Normal',
                          lockTTL: '12d',
                          name: 'Normal',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: 'region196',
                          price: 1160,
                          shippingEstimate: '5bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Expressa',
                          lockTTL: '12d',
                          name: 'Expressa',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1160,
                          shippingEstimate: '5bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Quebra Kit',
                          lockTTL: '12d',
                          name: 'Quebra Kit',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1392,
                          shippingEstimate: '2bd',
                          transitTime: '3d',
                        },
                        {
                          deliveryChannel: 'delivery',
                          deliveryWindow: null,
                          id: 'Sob Encomenda',
                          lockTTL: '12d',
                          name: 'Sob Encomenda',
                          pickupDistance: 0,
                          pickupPointId: '1_VTEX-RJ',
                          pickupStoreInfo: {
                            additionalInfo: null,
                            address: null,
                            dockId: null,
                            friendlyName: null,
                            isPickupStore: false,
                          },
                          polygonName: null,
                          price: 1392,
                          shippingEstimate: '32bd',
                          transitTime: '3d',
                        },
                      ],
                      transitTime: '3d',
                      versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                    },
                  ],
                  selectedAddresses: [
                    {
                      addressId: '-1425945657910',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '10',
                      country: 'BRA',
                      entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                      geoCoordinates: [],
                      neighborhood: 'Botafogo',
                      number: '518',
                      postalCode: '22250-040',
                      receiverName: 'Rodrigo Cunha',
                      reference: null,
                      state: 'RJ',
                      street: 'Praia de Botafogo',
                      versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                    },
                  ],
                  trackingHints: null,
                },
                status: 'handling',
                statusDescription: 'Preparando Entrega',
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    CurrencyDecimalDigits: 2,
                    CurrencyDecimalSeparator: ',',
                    CurrencyGroupSeparator: '.',
                    CurrencyGroupSize: 3,
                    StartsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: {
                  SubscriptionGroupId: 'A64AC73C0FB8693A7ADB4AC69CA4FD5F',
                  Subscriptions: [
                    {
                      ExecutionCount: 724,
                      ItemIndex: 0,
                      Plan: {
                        frequency: { interval: 1, periodicity: 'DAILY' },
                        type: 'RECURRING_PAYMENT',
                        validity: {
                          begin: '2022-01-10T00:00:00.0000000+00:00',
                          end: '2024-02-03T00:00:00.0000000+00:00',
                        },
                      },
                      PriceAtSubscriptionDate: 100,
                    },
                  ],
                },
                taxData: {
                  areTaxesDesignatedByMarketplace: true,
                  taxInfoCollection: [
                    {
                      itemIndex: 0,
                      priceTags: [
                        {
                          isPercentual: false,
                          name: 'Taxes (Magazine Luisa)',
                          rawValue: 'COLOCAR_O_VALOR_SEM_DECIMAL',
                        },
                      ],
                      sku: 'COLOCAR_O_SKUID',
                    },
                  ],
                },
                totals: [
                  { id: 'Items', name: 'Total dos Itens', value: 3290 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                  { id: 'Shipping', name: 'Total do Frete', value: 1160 },
                  { id: 'Tax', name: 'Total da Taxa', value: 0 },
                  { id: 'Change', name: 'Total das mudanças', value: -3290 },
                ],
                value: 1160,
              },
              schema: resolver(UserorderdetailsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve user order details',
      tags: ['User orders'],
    }),
    validator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    validator(
      'query',
      z.object({ clientEmail: z.string().meta({ examples: ['customer@mail.com'] }) }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/expressions/jsonata',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint allows you to test a JSON document with a JSONata expression, returning `true` if the document meets the criteria posed in the expression, or `false` if it does not.\n\r\n\rSince JSONata expressions can be used to filter order updates in the [Orders API feed and hook](https://developers.vtex.com/docs/guides/orders-feed), this endpoint can be used to test an expression's results before configuring the [feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n\rLearn more about how to use JSONata expressions, in the [JSONata documentation](https://docs.jsonata.org/overview.html).",
      operationId: 'TestJSONataExpression',
      responses: {
        '200': {
          content: { 'text/plain': { examples: { response: { value: 'True' } } } },
          description: 'OK',
        },
      },
      summary: 'Test JSONata expression',
      tags: ['Feed v3'],
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    validator('json', TestJSONataExpressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve items from [feed](https://developers.vtex.com/docs/guides/orders-feed) queue. \n\r\nThe event will be removed if the message `send retry` is equal to, or greater than the maximum retention period.\r\n\r\n> This API will return `404 Not Found` if there is no [Feed Configuration](https://developers.vtex.com/docs/guides/orders-feed) available for the given X-VTEX-API-AppKey.',
      operationId: 'Getfeedorderstatus1',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  currentChange: '2019-08-12T20:54:23.7153839Z',
                  domain: 'Fulfillment',
                  eventId: 'ED423DDED4C1AE580CADAC1A4D02DA3F',
                  handle:
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoidnRleGFwcGtleS1wYXJ0bmVyc2xhdGFtLVJNQkpNUyIsIkFwcEtleSI6InZ0ZXhhcHBrZXktcGFydG5lcnNsYXRhbS1STUJKTVMiLCJBY2NvdW50IjoicGFydG5lcnNsYXRhbSIsIkhhbmRsZSI6IkFRRUIzbmtWR0piOXhhNGRjYlpkOTFVVWMyL2JObHc0Qnp3ZlNLV201Rjg2QXgrSGlRM053bEJkb2NwM2wvVytLdjFNQTZ4d3ZLcFYwYjlSeUttNVRpb3hrSVFMSG1Uck9xenB2aFlwU29uMzRrVmlNaWZHY2lnZFFqalBJdk00eWU4amVuaS9QKytaTmVxOFZWeFNGay81Yzg3YS84MTRjTFg2WGZPR2x2WitlTnVjTzA3S3UxK0xXaU5vQmJEY0cycGxKekxkRks3Qld3b1NTV3BmSWhrOGhmSFNkSzlzZVpJeG01QXFLbHFrUHNDNGk5emVaYVpBUVVrSi9aZWo3UjRrRDVRaXFjNmpjcnFheEdHc1lsNHMzUWM0ZmtWdmhYblJVQ2l2ZGdpMEtUYS8zcXlWWU9QTktIV2huTlZxMEZHNDNjME4vaWh6dDc0d1laNVl6aDFJRitHU2t1YTkrN1pCdnQ2VGs1cFRhZmVVclk0ckNPL2Fobnl1eXFLOG53ZkorVWxUTmt2ZVNFS29FdTNiUWQzSmc5R1lYWHlXOVVxRGo5dHJIZ1N5M3ZZa0dBWjd0MDZNZWUwQnBsdFBxWExaIiwiT3JkZXJJZCI6Ijk1MzcxMjAwNDEyNi0wMSIsIk1lc3NhZ2VJZCI6ImI5YjI4NDkwLTNjNzAtNDdjNi1hMTE3LWNhN2FjMTk2MDY1OSIsIkRvbWFpbiI6IkZ1bGZpbGxtZW50IiwiU3RhdGUiOiJyZWFkeS1mb3ItaGFuZGxpbmciLCJMYXN0U3RhdGUiOiJ3aW5kb3ctdG8tY2FuY2VsIiwiTGFzdENoYW5nZSI6IjA4LzEyLzIwMTkgMjA6NTQ6MDEiLCJDdXJyZW50Q2hhbmdlIjoiMDgvMTIvMjAxOSAyMDo1NDoyMyIsIkNyZWF0ZWRBdCI6IjA4LzEyLzIwMTkgMjE6MDE6MzAiLCJpc3MiOiJicm9hZGNhc3QtYXBpLnZ0ZXhjb21tZXJjZS5jb20uYnIiLCJhdWQiOiJwYXJ0bmVyc2xhdGFtX3Z0ZXhhcHBrZXktcGFydG5lcnNsYXRhbS1STUJKTVMifQ.7RQBZQb6pHhFhA_jMKTiSoJbDck7awgD3Xx7sdJcW6w',
                  lastChange: '2019-08-12T20:54:01.134057Z',
                  lastState: 'window-to-cancel',
                  orderId: '953712004126-01',
                  state: 'ready-for-handling',
                },
              ],
              schema: resolver(z.array(GetfeedorderstatusSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve feed items',
      tags: ['Feed v3'],
    }),
    validator('query', z.object({ maxlot: z.string().default('{{maxLot}}') })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed',
    describeRoute({
      deprecated: false,
      description:
        'Commit items in the [feed](https://developers.vtex.com/docs/guides/orders-feed) queue.',
      operationId: 'Commititemfeedorderstatus',
      responses: {
        '200': { content: { 'text/plain': { schema: resolver(z.object({})) } }, description: 'OK' },
      },
      summary: 'Commit feed items',
      tags: ['Feed v3'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', CommititemfeedorderstatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed/config',
    describeRoute({
      deprecated: false,
      description:
        "The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetFeedConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    approximateAgeOfOldestMessageInSeconds: z
                      .number()
                      .meta({
                        description:
                          'Aproximate age of the oldest message in the feed, measured in seconds.',
                      })
                      .exactOptional(),
                    filter: z
                      .object({
                        disableSingleFire: z
                          .boolean()
                          .meta({
                            description:
                              'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
                          })
                          .exactOptional(),
                        expression: z
                          .string()
                          .meta({
                            description:
                              'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
                          })
                          .exactOptional(),
                        status: z
                          .array(
                            z
                              .string()
                              .meta({ description: 'Order status to be filtered in the feed.' }),
                          )
                          .meta({
                            description:
                              'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Information on how orders are filtered to show on the feed.',
                      })
                      .exactOptional(),
                    quantity: z
                      .int()
                      .meta({
                        description:
                          'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
                      })
                      .exactOptional(),
                    queue: z
                      .object({
                        MessageRetentionPeriodInSeconds: z
                          .int()
                          .meta({
                            description:
                              'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
                          })
                          .exactOptional(),
                        visibilityTimeoutInSeconds: z
                          .int()
                          .meta({
                            description:
                              'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Information that define the functioning of the queue.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        filter: {
                          disableSingleFire: false,
                          expression: 'status = "payment-pending"',
                          type: 'FromOrders',
                        },
                        queue: {
                          messageRetentionPeriodInSeconds: 345600,
                          visibilityTimeoutInSeconds: 240,
                        },
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get feed configuration',
      tags: ['Feed v3'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed/config',
    describeRoute({
      deprecated: false,
      description:
        'The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration)\n\r\n\rThere are two types of filtering that can be used. The `FromWorkflow` type filters orders by status, whereas the `FromOrders` type uses JSONata expressions to filter orders according to any property in the orders JSON document. This enables stores to filter delivered orders and orders in which products have been added or removed, for example. To learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [Test JSONata expression](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata) endpoint.',
      operationId: 'FeedConfiguration',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'The credentials are not enabled to access the service' },
        '404': { description: 'Value not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Create or update feed configuration',
      tags: ['Feed v3'],
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    validator('json', FeedConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/feed/config',
    describeRoute({
      deprecated: false,
      description:
        'Deletes the configuration set up in [Feed v3](https://developers.vtex.com/docs/guides/orders-feed).',
      operationId: 'FeedConfigurationDelete',
      responses: {
        '200': { description: 'OK' },
        '400': {
          description: 'Bad request - Unable to check address / Only https scheme is accepted',
        },
        '403': { description: 'The credentials are not enabled to access the service' },
        '404': { description: 'Value not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Delete feed configuration',
      tags: ['Feed v3'],
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/hook/config',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a given hook's configuration details. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook). \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetHookConfiguration',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get hook configuration',
      tags: ['Order hook'],
    }),
    validator(
      'query',
      z.object({
        clientEmail: z
          .string()
          .meta({ examples: ['customer@mail.com'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        per_page: z
          .string()
          .meta({ examples: ['15'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/hook/config',
    describeRoute({
      deprecated: false,
      description:
        'Configures filtering rules applied to orders hook. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).\n\r\n\rThere are two types of filtering that can be used: \n\r\n\r - `FromWorkflow`: filters orders by status.\n\r\n\r - `FromOrders`: uses JSONata expressions to filter orders according to any property in the orders JSON document.\n\r\n\r This enables stores to filter delivered orders and orders in which products have been added or removed, for example.\n\r\n\rTo learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [expressions API](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata).',
      operationId: 'HookConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CurrentChange: '2019-08-14T17:12:48.0965893Z',
                Domain: 'Fulfillment',
                LastChange: '2019-08-14T17:11:39.2550122Z',
                LastState: 'window-to-cancel',
                OrderId: 'v52277740atmc-01',
                Origin: { Account: 'automacaoqa', Key: 'vtexappkey-appvtex' },
                State: 'ready-for-handling',
              },
              schema: resolver(HookConfigurationSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or update hook configuration',
      tags: ['Order hook'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', HookConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/hook/config',
    describeRoute({
      deprecated: false,
      description:
        'Deletes a given hook configuration.\n\r\n\rLearn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).',
      operationId: 'DeleteHookConfiguration',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'The credentials are not enabled to access the service' },
        '404': { description: 'Value not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Delete hook configuration',
      tags: ['Order hook'],
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
