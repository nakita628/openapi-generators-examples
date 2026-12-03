import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/company/announcement/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyAnnouncementParams,
    response: { 200: ApiModel.CompanyAnnouncementResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves announcement data',
      description: 'Request full announcement data identified by announcement id',
      operationId: 'CompanyAnnouncement',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/deepsearch/isin', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CompanyDeepsearchISINBody,
    response: { 200: ApiModel.CompanyDeepsearchISINResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of stock exchange listings',
      description:
        'Lookup stock exchange listings identified by an ISIN (International Securities Identification Number) number. Search is forwarded to a provider.',
      operationId: 'CompanyDeepsearchISIN',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/deepsearch/lei/:number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyDeepsearchLEIParams,
    query: ApiModel.CompanyDeepsearchLEIQuery,
    response: { 200: ApiModel.CompanyDeepsearchLEIResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies',
      description:
        'Lookup companies identified by a LEI (Legal Entity Identifier) number. Search is forwarded to a provider.',
      operationId: 'CompanyDeepsearchLEI',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/deepsearch/name/:country/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyDeepsearchNameParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies from the official business register',
      description:
        'Search for companies with a certain name. Search is forwarded to the respective business register of the country.',
      operationId: 'CompanyDeepsearchName',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/deepsearch/number/:country/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyDeepsearchNumberParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies from the official business register',
      description:
        'Search for companies with a certain register number. Search is forwarded to the respective business register of the country.',
      operationId: 'CompanyDeepsearchNumber',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/monitoring/changeTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.CompanyMonitorChangeTypesListResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Get available ChangeTypes',
      description: 'Get current list of available ChangeTypes to subscribe to',
      operationId: 'CompanyMonitorChangeTypesList',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/monitoring/list', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of registered monitors',
      description: 'Query list of all registered monitors for logged in user',
      operationId: 'CompanyMonitorList',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/monitoring/list/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyMonitorIdParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Get monitor status for specific company id',
      description:
        'Query status of registered monitors for a specific company identified by a company id',
      operationId: 'CompanyMonitorId',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/monitoring/register/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyMonitorRegisterParams,
    body: ApiModel.CompanyMonitorRegisterBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Register a Company for monitoring',
      description:
        'Add a company to your perpetual monitoring list and register a callback URL to get monitoring alerts.',
      operationId: 'CompanyMonitorRegister',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/monitoring/unregister/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyMonitorUnregisterParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Deactivates an active notification',
      description:
        'Deactivate a previously registered company monitor identified by the notifier id',
      operationId: 'CompanyMonitorUnregister',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/notification/list', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of registered notifications',
      description: 'Query list of registered callback URLs for logged in user',
      operationId: 'CompanyNotificationList',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/notification/list/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyNotificationIdParams,
    response: { 200: ApiModel.CompanyNotificationIdResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of registered notifications',
      description:
        'Query list of registered notifications for a specific company identified by a company id',
      operationId: 'CompanyNotificationId',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/notification/register/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyNotificationRegisterParams,
    body: ApiModel.CompanyNotificationRegisterBody,
    response: { 200: ApiModel.CompanyNotificationRegisterResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Creates a new notification',
      description: 'Register a new callback URL to get notifications about companies.',
      operationId: 'CompanyNotificationRegister',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/notification/unregister/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyNotificationUnregisterParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Unregister a company from Monitoring',
      description:
        'Deactivate a previously registered company monitor identified by the notifier id',
      operationId: 'CompanyNotificationUnregister',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/search/name/:country/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanySearchNameParams,
    query: ApiModel.CompanySearchNameQuery,
    response: { 200: ApiModel.CompanySearchNameResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies from the KYC API company index',
      description: 'KYC API company index lookup for companies with a certain name in a country.',
      operationId: 'CompanySearchName',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/search/number/:country/:number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanySearchNumberParams,
    query: ApiModel.CompanySearchNumberQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies from the KYC API company index',
      description:
        'KYC API company index lookup for companies with a certain register number in a country.',
      operationId: 'CompanySearchNumber',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/company/search/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyAlternativeSearchParams,
    body: ApiModel.CompanyAlternativeSearchBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves a list of companies from the KYC API company index',
      description:
        'KYC API company index lookup by country and mixed parameters. This function requires a country code then a mixture of name',
      operationId: 'CompanyAlternativeSearch',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/:id/announcements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyIdAnnouncementsParams,
    query: ApiModel.CompanyIdAnnouncementsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves company announcements',
      description:
        'Search announcements filed to the business register from a company identified by an id',
      operationId: 'CompanyIdAnnouncements',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/:id/super/:country', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyIdSuperParams,
    query: ApiModel.CompanyIdSuperQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves structured data extracted from a company document',
      description: 'Request company superdata identified by company id',
      operationId: 'CompanyIdSuper',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/company/:id/:dataset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CompanyIdDatasetParams,
    query: ApiModel.CompanyIdDatasetQuery,
    response: { 200: ApiModel.CompanyIdDatasetResponse200, default: t.Void() },
    detail: {
      tags: ['v1-company'],
      summary: 'Retrieves company details',
      description:
        'Get company details by id. The level of details is defined by the dataset parameter',
      operationId: 'CompanyIdDataset',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/ein-verification/basic-check', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EinVerificationBasicQuery,
    response: { 200: ApiModel.EinVerificationBasicResponse200, default: t.Void() },
    detail: {
      tags: ['v1-ein-verification'],
      summary: 'Verifies an EIN number',
      description: 'Performs a basic verification check of a given EIN tax number.',
      operationId: 'EinVerificationBasic',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/ein-verification/comprehensive-check', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EinVerificationComprehensiveQuery,
    response: { 200: ApiModel.EinVerificationComprehensiveResponse200, default: t.Void() },
    detail: {
      tags: ['v1-ein-verification'],
      summary: 'Verifies EIN number and retrieves company data',
      description:
        'Comprehensive verification of a given EIN number. Additionally to the basic verification it will lookup company details',
      operationId: 'EinVerificationComprehensive',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/ein-verification/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.EinVerificationLookupQuery,
    response: { 200: ApiModel.EinVerificationLookupResponse200, default: t.Void() },
    detail: {
      tags: ['v1-ein-verification'],
      summary: 'Retrieves a list of EIN numbers',
      description: 'Lookup EIN number for a company by its company name',
      operationId: 'EinVerificationLookup',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/iban-verification/check-iban', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.IbanBasicBody,
    response: { 200: ApiModel.IbanBasicResponse200, default: t.Void() },
    detail: {
      tags: ['v1-iban-verification'],
      summary: 'Checks validity of an IBAN number',
      description: 'Basic verification of an IBAN number validating its structure',
      operationId: 'IbanBasic',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/iban-verification/comprehensive-check-iban', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.IbanComprehensiveBody,
    response: { 200: ApiModel.IbanComprehensiveResponse200, default: t.Void() },
    detail: {
      tags: ['v1-iban-verification'],
      summary: 'Checks validity of an IBAN number',
      description:
        'Comprehensive verification of IBAN number using a service provider for verification',
      operationId: 'IbanComprehensive',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/nif-verification/basic-check/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.NifBasicParams,
    body: ApiModel.NifBasicBody,
    response: { 200: ApiModel.NifBasicResponse200, default: t.Void() },
    detail: {
      tags: ['v1-nif-verification'],
      summary: 'Verifies a NIF number',
      description:
        'Performs a basic verification check of a given NIF tax number against NIF.com. Optional parameters may be added to improve calculation of confidence score.',
      operationId: 'NifBasic',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/nif-verification/comprehensive-check/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.NifComprehensiveParams,
    body: ApiModel.NifComprehensiveBody,
    response: { 200: ApiModel.NifComprehensiveResponse200, default: t.Void() },
    detail: {
      tags: ['v1-nif-verification'],
      summary: 'Verifies a NIF number and retrieves company data',
      description:
        'Comprehensive verification of given portuguese NIF number against NIF.com. Optional parameters may help to build a better confidence score. Additional company data will be provided.',
      operationId: 'NifComprehensive',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/pepsanction/monitor/list', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.PepMonitorListResponse200, default: t.Void() },
    detail: {
      tags: ['v1-pepsanction'],
      summary: 'Retrieves a list of monitor entries',
      description: 'Retrieve a list of all active Pep Sanction Report monitors for this account',
      operationId: 'PepMonitorList',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/pepsanction/monitor/unregister/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PepMonitorUnregisterParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-pepsanction'],
      summary: 'Deactive a pep sanction monitor',
      description: 'Unregister a previously created Pep Sanction Report Monitor',
      operationId: 'PepMonitorUnregister',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/pepsanction/monitor/update/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PepMonitorUpdateParams,
    body: ApiModel.PepMonitorUpdateBody,
    response: { 200: ApiModel.PepMonitorUpdateResponse200, default: t.Void() },
    detail: {
      tags: ['v1-pepsanction'],
      summary: 'Update details of active Pep Sanction monitor',
      description: 'Update the webhook URL of an active Pep Sanction Report Monitor',
      operationId: 'PepMonitorUpdate',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/pepsanction/order/:type/:search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PepOrderParams,
    body: ApiModel.PepOrderBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-pepsanction'],
      summary: 'Orders a new Pep Sanction Check Report',
      description:
        'Order a new Pep Sanction Check by providing either a business or person name with some additional optional parameters.',
      operationId: 'PepOrder',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/pepsanction/retrieve/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PepRetrieveParams,
    headers: ApiModel.PepRetrieveHeaders,
    response: { 200: ApiModel.PepRetrieveResponse200, default: t.Void() },
    detail: {
      tags: ['v1-pepsanction'],
      summary: 'Returns a json or pdf report',
      description:
        'Retrieve a completed Pep Sanction check structured or in pdf depending on given accept header',
      operationId: 'PepRetrieve',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/availability/:sku/:subjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductAvailabilityParams,
    response: { 200: ApiModel.ProductAvailabilityResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Retrieves a document availability result',
      description:
        'Check availability and valid options for a particular product for a particular company identfied by its id',
      operationId: 'ProductAvailability',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/catalog/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductCatalogParams,
    response: { 200: ApiModel.ProductCatalogResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Returns a catalog of products',
      description:
        'Returns a catalog of purchasable products available with some metadata for a particular country',
      operationId: 'ProductCatalog',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/notifier/:notifierId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductNotifierParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Returns metadata for a notifier',
      description:
        'Queries and returns all metadata associated with a notifier identified by its notifer id',
      operationId: 'ProductNotifier',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/notifier/:notifierId/:type/:uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductNotifierCreateParams,
    response: { 200: ApiModel.ProductNotifierCreateResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Creates a notifier for an order',
      description:
        'Create a notifier for a particular order. Parameters can be supplied in the path',
      operationId: 'ProductNotifierCreate',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/order/concierge', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ProductOrderConciergeBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Places a concierge order',
      description: 'Place an order for a concierge product',
      operationId: 'ProductOrderConcierge',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/order/ubo', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ProductOrderUboBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Places a UBO order',
      description: 'Place an order for a UBO (ultimate beneficial owner) discovery report',
      operationId: 'ProductOrderUbo',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/order/:sku/:subjectId/:subjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductOrderWithOptionParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Places a product order',
      description:
        'Place an order for a particular product identified by its SKU with a particular option for a particular company identified by its id',
      operationId: 'ProductOrderWithOption',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/order/:sku/:subjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductOrderParams,
    response: { 200: ApiModel.ProductOrderResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Places a product order',
      description:
        'Place an order for a particular product identified by its SKU for a particular company identified by its id',
      operationId: 'ProductOrder',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/search/:subjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductSearchParams,
    response: { 200: ApiModel.ProductSearchResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Returns a list of products',
      description: 'Search for possible products for a particular company identified by its id',
      operationId: 'ProductSearch',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/status/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductStatusParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Returns metadata for a order',
      description: 'Retrieve the current status of an order identified by its order id',
      operationId: 'ProductStatus',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/product/update/:action/:orderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductUpdateActionParams,
    body: ApiModel.ProductUpdateActionBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Updates metadata of an order',
      description: 'Update an existing order identified by its order id',
      operationId: 'ProductUpdateAction',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/product/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ProductRetrieveParams,
    response: { 200: ApiModel.ProductRetrieveResponse200, default: t.Void() },
    detail: {
      tags: ['v1-product'],
      summary: 'Retrieves the result of an order',
      description:
        'Retrieves the document or structured data associated with a completed order identified with its order id',
      operationId: 'ProductRetrieve',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/system/countries', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.SystemCountriesResponse200,
      default: ApiModel.SystemCountriesResponsedefault,
    },
    detail: {
      tags: ['v1-system'],
      summary: 'Returns a list of countries',
      description: 'Retrieve the list of all currently enabled countries',
      operationId: 'SystemCountries',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/system/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.HealthCheckResponse200, default: t.Void() },
    detail: {
      tags: ['v1-system'],
      summary: 'Returns the health information for the official business registers based on usage.',
      description:
        'Returns the health information for the official business registers based on usage.',
      operationId: 'HealthCheck',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/system/pricelist', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.SystemPricelistResponse200, default: t.Void() },
    detail: {
      tags: ['v1-system'],
      summary: 'Returns a list of products with prices',
      description: 'Retrieve pricing rules for your subscription plan',
      operationId: 'SystemPricelist',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/tin-verification/basic-check', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TinVerificationBasicCheckQuery,
    response: { 200: ApiModel.TinVerificationBasicCheckResponse200, default: t.Void() },
    detail: {
      tags: ['v1-tin-verification'],
      summary: 'Verifies a TIN number',
      description: 'Performs a basic verification check of a given TIN number and name.',
      operationId: 'TinVerificationBasicCheck',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/tin-verification/comprehensive-check', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TinVerificationComprehensiveCheckQuery,
    response: { 200: ApiModel.TinVerificationComprehensiveCheckResponse200, default: t.Void() },
    detail: {
      tags: ['v1-tin-verification'],
      summary: 'EIN Name Lookup with TIN number and retrieves company data',
      description:
        'Performs an EIN name match using provided TIN Number. Additionally to the name lookup it will lookup company details',
      operationId: 'TinVerificationComprehensiveCheck',
      security: [{ user_key: [] }],
    },
  })
  .get('/api/v1/tin-verification/name-lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TinVerificationNameLookupQuery,
    response: { 200: ApiModel.TinVerificationNameLookupResponse200, default: t.Void() },
    detail: {
      tags: ['v1-tin-verification'],
      summary: 'EIN Name Lookup with TIN number',
      description: 'Performs an EIN name match using provided TIN Number',
      operationId: 'TinVerificationNameLookup',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/vat-verification/basic-check/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VatBasicParams,
    body: ApiModel.VatBasicBody,
    response: { 200: ApiModel.VatBasicResponse200, default: t.Void() },
    detail: {
      tags: ['v1-vat-verification'],
      summary: 'Returns a verification result',
      description:
        'Basic verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
      operationId: 'VatBasic',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/vat-verification/comprehensive-check/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VatComprehensiveParams,
    body: ApiModel.VatComprehensiveBody,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['v1-vat-verification'],
      summary: 'Returns a verification result and company data',
      description:
        'Extended verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
      operationId: 'VatComprehensive',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/vat-verification/leveltwo-check/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VatLevelTwoParams,
    body: ApiModel.VatLevelTwoBody,
    response: { 200: ApiModel.VatLevelTwoResponse200, default: t.Void() },
    detail: {
      tags: ['v1-vat-verification'],
      summary: 'Returns a level two verification result',
      description:
        'Second Level Verification of VAT number against BMF Austria. Optional confirmation parameter can be provided to order a Confirmation Report.',
      operationId: 'VatLevelTwo',
      security: [{ user_key: [] }],
    },
  })
  .post('/api/v1/vat-verification/lookup/:country', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VatLookupParams,
    body: ApiModel.VatLookupBody,
    response: { 200: ApiModel.VatLookupResponse200, default: t.Void() },
    detail: {
      tags: ['v1-vat-verification'],
      summary: 'Returns a list of vat numbers with additional data',
      description:
        'Reverse VAT Lookup: Search for companies and their VAT numbers by company name. Search is forwarded to a provider.',
      operationId: 'VatLookup',
      security: [{ user_key: [] }],
    },
  })
