import { Elysia } from 'elysia'
import {
  GoogleCloudChannelV1AssociationInfoSchema,
  GoogleCloudChannelV1ChannelPartnerLinkSchema,
  GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
  GoogleCloudChannelV1CloudIdentityInfoSchema,
  GoogleCloudChannelV1ColumnSchema,
  GoogleCloudChannelV1CommitmentSettingsSchema,
  GoogleCloudChannelV1ConditionalOverrideSchema,
  GoogleCloudChannelV1ConstraintsSchema,
  GoogleCloudChannelV1ContactInfoSchema,
  GoogleCloudChannelV1CreateEntitlementRequestSchema,
  GoogleCloudChannelV1CustomerSchema,
  GoogleCloudChannelV1CustomerConstraintsSchema,
  GoogleCloudChannelV1CustomerRepricingConfigSchema,
  GoogleCloudChannelV1EduDataSchema,
  GoogleCloudChannelV1EntitlementSchema,
  GoogleCloudChannelV1ImportCustomerRequestSchema,
  GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema,
  GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema,
  GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema,
  GoogleCloudChannelV1ListCustomersResponseSchema,
  GoogleCloudChannelV1ListEntitlementsResponseSchema,
  GoogleCloudChannelV1ListOffersResponseSchema,
  GoogleCloudChannelV1ListProductsResponseSchema,
  GoogleCloudChannelV1ListReportsResponseSchema,
  GoogleCloudChannelV1ListSkusResponseSchema,
  GoogleCloudChannelV1MarketingInfoSchema,
  GoogleCloudChannelV1MediaSchema,
  GoogleCloudChannelV1OfferSchema,
  GoogleCloudChannelV1ParameterSchema,
  GoogleCloudChannelV1ParameterDefinitionSchema,
  GoogleCloudChannelV1PercentageAdjustmentSchema,
  GoogleCloudChannelV1PeriodSchema,
  GoogleCloudChannelV1PlanSchema,
  GoogleCloudChannelV1PriceSchema,
  GoogleCloudChannelV1PriceByResourceSchema,
  GoogleCloudChannelV1PricePhaseSchema,
  GoogleCloudChannelV1PriceTierSchema,
  GoogleCloudChannelV1ProductSchema,
  GoogleCloudChannelV1ProvisionedServiceSchema,
  GoogleCloudChannelV1RenewalSettingsSchema,
  GoogleCloudChannelV1ReportSchema,
  GoogleCloudChannelV1RepricingAdjustmentSchema,
  GoogleCloudChannelV1RepricingConditionSchema,
  GoogleCloudChannelV1RepricingConfigSchema,
  GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema,
  GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema,
  GoogleCloudChannelV1SkuSchema,
  GoogleCloudChannelV1SkuGroupConditionSchema,
  GoogleCloudChannelV1TrialSettingsSchema,
  GoogleCloudChannelV1ValueSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
  GoogleTypeDateSchema,
  GoogleTypeDecimalSchema,
  GoogleTypeMoneySchema,
  GoogleTypePostalAddressSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudChannelV1AssociationInfo: GoogleCloudChannelV1AssociationInfoSchema,
    GoogleCloudChannelV1ChannelPartnerLink: GoogleCloudChannelV1ChannelPartnerLinkSchema,
    GoogleCloudChannelV1ChannelPartnerRepricingConfig:
      GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
    GoogleCloudChannelV1CloudIdentityInfo: GoogleCloudChannelV1CloudIdentityInfoSchema,
    GoogleCloudChannelV1Column: GoogleCloudChannelV1ColumnSchema,
    GoogleCloudChannelV1CommitmentSettings: GoogleCloudChannelV1CommitmentSettingsSchema,
    GoogleCloudChannelV1ConditionalOverride: GoogleCloudChannelV1ConditionalOverrideSchema,
    GoogleCloudChannelV1Constraints: GoogleCloudChannelV1ConstraintsSchema,
    GoogleCloudChannelV1ContactInfo: GoogleCloudChannelV1ContactInfoSchema,
    GoogleCloudChannelV1CreateEntitlementRequest:
      GoogleCloudChannelV1CreateEntitlementRequestSchema,
    GoogleCloudChannelV1Customer: GoogleCloudChannelV1CustomerSchema,
    GoogleCloudChannelV1CustomerConstraints: GoogleCloudChannelV1CustomerConstraintsSchema,
    GoogleCloudChannelV1CustomerRepricingConfig: GoogleCloudChannelV1CustomerRepricingConfigSchema,
    GoogleCloudChannelV1EduData: GoogleCloudChannelV1EduDataSchema,
    GoogleCloudChannelV1Entitlement: GoogleCloudChannelV1EntitlementSchema,
    GoogleCloudChannelV1ImportCustomerRequest: GoogleCloudChannelV1ImportCustomerRequestSchema,
    GoogleCloudChannelV1ListChannelPartnerLinksResponse:
      GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema,
    GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse:
      GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema,
    GoogleCloudChannelV1ListCustomerRepricingConfigsResponse:
      GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema,
    GoogleCloudChannelV1ListCustomersResponse: GoogleCloudChannelV1ListCustomersResponseSchema,
    GoogleCloudChannelV1ListEntitlementsResponse:
      GoogleCloudChannelV1ListEntitlementsResponseSchema,
    GoogleCloudChannelV1ListOffersResponse: GoogleCloudChannelV1ListOffersResponseSchema,
    GoogleCloudChannelV1ListProductsResponse: GoogleCloudChannelV1ListProductsResponseSchema,
    GoogleCloudChannelV1ListReportsResponse: GoogleCloudChannelV1ListReportsResponseSchema,
    GoogleCloudChannelV1ListSkusResponse: GoogleCloudChannelV1ListSkusResponseSchema,
    GoogleCloudChannelV1MarketingInfo: GoogleCloudChannelV1MarketingInfoSchema,
    GoogleCloudChannelV1Media: GoogleCloudChannelV1MediaSchema,
    GoogleCloudChannelV1Offer: GoogleCloudChannelV1OfferSchema,
    GoogleCloudChannelV1Parameter: GoogleCloudChannelV1ParameterSchema,
    GoogleCloudChannelV1ParameterDefinition: GoogleCloudChannelV1ParameterDefinitionSchema,
    GoogleCloudChannelV1PercentageAdjustment: GoogleCloudChannelV1PercentageAdjustmentSchema,
    GoogleCloudChannelV1Period: GoogleCloudChannelV1PeriodSchema,
    GoogleCloudChannelV1Plan: GoogleCloudChannelV1PlanSchema,
    GoogleCloudChannelV1Price: GoogleCloudChannelV1PriceSchema,
    GoogleCloudChannelV1PriceByResource: GoogleCloudChannelV1PriceByResourceSchema,
    GoogleCloudChannelV1PricePhase: GoogleCloudChannelV1PricePhaseSchema,
    GoogleCloudChannelV1PriceTier: GoogleCloudChannelV1PriceTierSchema,
    GoogleCloudChannelV1Product: GoogleCloudChannelV1ProductSchema,
    GoogleCloudChannelV1ProvisionedService: GoogleCloudChannelV1ProvisionedServiceSchema,
    GoogleCloudChannelV1RenewalSettings: GoogleCloudChannelV1RenewalSettingsSchema,
    GoogleCloudChannelV1Report: GoogleCloudChannelV1ReportSchema,
    GoogleCloudChannelV1RepricingAdjustment: GoogleCloudChannelV1RepricingAdjustmentSchema,
    GoogleCloudChannelV1RepricingCondition: GoogleCloudChannelV1RepricingConditionSchema,
    GoogleCloudChannelV1RepricingConfig: GoogleCloudChannelV1RepricingConfigSchema,
    GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity:
      GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema,
    GoogleCloudChannelV1RepricingConfigEntitlementGranularity:
      GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema,
    GoogleCloudChannelV1Sku: GoogleCloudChannelV1SkuSchema,
    GoogleCloudChannelV1SkuGroupCondition: GoogleCloudChannelV1SkuGroupConditionSchema,
    GoogleCloudChannelV1TrialSettings: GoogleCloudChannelV1TrialSettingsSchema,
    GoogleCloudChannelV1Value: GoogleCloudChannelV1ValueSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
    GoogleTypeDecimal: GoogleTypeDecimalSchema,
    GoogleTypeMoney: GoogleTypeMoneySchema,
    GoogleTypePostalAddress: GoogleTypePostalAddressSchema,
  })
  .get('/v1/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudchannelProductsListQuery,
    response: { 200: 'GoogleCloudChannelV1ListProductsResponse' },
    detail: {
      tags: ['products'],
      description:
        'Lists the Products the reseller is authorized to sell. Possible error codes: * INVALID_ARGUMENT: Required request parameters are missing or invalid.',
      operationId: 'cloudchannel.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelOperationsListParams,
    query: V1Model.cloudchannelOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'cloudchannel.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelOperationsDeleteParams,
    query: V1Model.cloudchannelOperationsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['operations'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'cloudchannel.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsPatchParams,
    query: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsPatchQuery,
    body: 'GoogleCloudChannelV1CustomerRepricingConfig',
    response: { 200: 'GoogleCloudChannelV1CustomerRepricingConfig' },
    detail: {
      tags: ['accounts'],
      description:
        "Updates a CustomerRepricingConfig. Call this method to set modifications for a specific customer's bill. This method overwrites the existing CustomerRepricingConfig. You can only update configs if the RepricingConfig.effective_invoice_month is a future month. To make changes to configs for the current month, use CreateCustomerRepricingConfig, taking note of its restrictions. You cannot update the RepricingConfig.effective_invoice_month. When updating a config in the future: * This config must already exist. Possible Error Codes: * PERMISSION_DENIED: If the account making the request and the account being queried are different. * INVALID_ARGUMENT: Missing or invalid required parameters in the request. Also displays if the updated config is for the current month or past months. * NOT_FOUND: The CustomerRepricingConfig specified does not exist or is not associated with the given account. * INTERNAL: Any non-user error related to technical issues in the backend. In this case, contact Cloud Channel support. Return Value: If successful, the updated CustomerRepricingConfig resource, otherwise returns an error.",
      operationId: 'cloudchannel.accounts.customers.customerRepricingConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/channelPartnerLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsChannelPartnerLinksListParams,
    query: V1Model.cloudchannelAccountsChannelPartnerLinksListQuery,
    response: { 200: 'GoogleCloudChannelV1ListChannelPartnerLinksResponse' },
    detail: {
      tags: ['accounts'],
      description:
        "List ChannelPartnerLinks belonging to a distributor. You must be a distributor to call this method. Possible error codes: * PERMISSION_DENIED: The reseller account making the request is different from the reseller account in the API request. * INVALID_ARGUMENT: Required request parameters are missing or invalid. Return value: The list of the distributor account's ChannelPartnerLink resources.",
      operationId: 'cloudchannel.accounts.channelPartnerLinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/channelPartnerLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsChannelPartnerLinksCreateParams,
    query: V1Model.cloudchannelAccountsChannelPartnerLinksCreateQuery,
    body: 'GoogleCloudChannelV1ChannelPartnerLink',
    response: { 200: 'GoogleCloudChannelV1ChannelPartnerLink' },
    detail: {
      tags: ['accounts'],
      description:
        'Initiates a channel partner link between a distributor and a reseller, or between resellers in an n-tier reseller channel. Invited partners need to follow the invite_link_uri provided in the response to accept. After accepting the invitation, a link is set up between the two parties. You must be a distributor to call this method. Possible error codes: * PERMISSION_DENIED: The reseller account making the request is different from the reseller account in the API request. * INVALID_ARGUMENT: Required request parameters are missing or invalid. * ALREADY_EXISTS: The ChannelPartnerLink sent in the request already exists. * NOT_FOUND: No Cloud Identity customer exists for provided domain. * INTERNAL: Any non-user error related to a technical issue in the backend. Contact Cloud Channel support. * UNKNOWN: Any non-user error related to a technical issue in the backend. Contact Cloud Channel support. Return value: The new ChannelPartnerLink resource.',
      operationId: 'cloudchannel.accounts.channelPartnerLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/channelPartnerRepricingConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsChannelPartnerLinksChannelPartnerRepricingConfigsListParams,
    query: V1Model.cloudchannelAccountsChannelPartnerLinksChannelPartnerRepricingConfigsListQuery,
    response: { 200: 'GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists information about how a Reseller modifies their bill before sending it to a ChannelPartner. Possible Error Codes: * PERMISSION_DENIED: If the account making the request and the account being queried are different. * NOT_FOUND: The ChannelPartnerRepricingConfig specified does not exist or is not associated with the given account. * INTERNAL: Any non-user error related to technical issues in the backend. In this case, contact Cloud Channel support. Return Value: If successful, the ChannelPartnerRepricingConfig resources. The data for each resource is displayed in the ascending order of: * Channel Partner ID * RepricingConfig.effective_invoice_month * ChannelPartnerRepricingConfig.update_time If unsuccessful, returns an error.',
      operationId: 'cloudchannel.accounts.channelPartnerLinks.channelPartnerRepricingConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/channelPartnerRepricingConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.cloudchannelAccountsChannelPartnerLinksChannelPartnerRepricingConfigsCreateParams,
    query: V1Model.cloudchannelAccountsChannelPartnerLinksChannelPartnerRepricingConfigsCreateQuery,
    body: 'GoogleCloudChannelV1ChannelPartnerRepricingConfig',
    response: { 200: 'GoogleCloudChannelV1ChannelPartnerRepricingConfig' },
    detail: {
      tags: ['accounts'],
      description:
        "Creates a ChannelPartnerRepricingConfig. Call this method to set modifications for a specific ChannelPartner's bill. You can only create configs if the RepricingConfig.effective_invoice_month is a future month. If needed, you can create a config for the current month, with some restrictions. When creating a config for a future month, make sure there are no existing configs for that RepricingConfig.effective_invoice_month. The following restrictions are for creating configs in the current month. * This functionality is reserved for recovering from an erroneous config, and should not be used for regular business cases. * The new config will not modify exports used with other configs. Changes to the config may be immediate, but may take up to 24 hours. * There is a limit of ten configs for any ChannelPartner or RepricingConfig.effective_invoice_month. * The contained ChannelPartnerRepricingConfig.repricing_config vaule must be different from the value used in the current config for a ChannelPartner. Possible Error Codes: * PERMISSION_DENIED: If the account making the request and the account being queried are different. * INVALID_ARGUMENT: Missing or invalid required parameters in the request. Also displays if the updated config is for the current month or past months. * NOT_FOUND: The ChannelPartnerRepricingConfig specified does not exist or is not associated with the given account. * INTERNAL: Any non-user error related to technical issues in the backend. In this case, contact Cloud Channel support. Return Value: If successful, the updated ChannelPartnerRepricingConfig resource, otherwise returns an error.",
      operationId:
        'cloudchannel.accounts.channelPartnerLinks.channelPartnerRepricingConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/customerRepricingConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsListParams,
    query: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsListQuery,
    response: { 200: 'GoogleCloudChannelV1ListCustomerRepricingConfigsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists information about how a Reseller modifies their bill before sending it to a Customer. Possible Error Codes: * PERMISSION_DENIED: If the account making the request and the account being queried are different. * NOT_FOUND: The CustomerRepricingConfig specified does not exist or is not associated with the given account. * INTERNAL: Any non-user error related to technical issues in the backend. In this case, contact Cloud Channel support. Return Value: If successful, the CustomerRepricingConfig resources. The data for each resource is displayed in the ascending order of: * Customer ID * RepricingConfig.EntitlementGranularity.entitlement * RepricingConfig.effective_invoice_month * CustomerRepricingConfig.update_time If unsuccessful, returns an error.',
      operationId: 'cloudchannel.accounts.customers.customerRepricingConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/customerRepricingConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsCreateParams,
    query: V1Model.cloudchannelAccountsCustomersCustomerRepricingConfigsCreateQuery,
    body: 'GoogleCloudChannelV1CustomerRepricingConfig',
    response: { 200: 'GoogleCloudChannelV1CustomerRepricingConfig' },
    detail: {
      tags: ['accounts'],
      description:
        "Creates a CustomerRepricingConfig. Call this method to set modifications for a specific customer's bill. You can only create configs if the RepricingConfig.effective_invoice_month is a future month. If needed, you can create a config for the current month, with some restrictions. When creating a config for a future month, make sure there are no existing configs for that RepricingConfig.effective_invoice_month. The following restrictions are for creating configs in the current month. * This functionality is reserved for recovering from an erroneous config, and should not be used for regular business cases. * The new config will not modify exports used with other configs. Changes to the config may be immediate, but may take up to 24 hours. * There is a limit of ten configs for any RepricingConfig.EntitlementGranularity.entitlement or RepricingConfig.effective_invoice_month. * The contained CustomerRepricingConfig.repricing_config vaule must be different from the value used in the current config for a RepricingConfig.EntitlementGranularity.entitlement. Possible Error Codes: * PERMISSION_DENIED: If the account making the request and the account being queried are different. * INVALID_ARGUMENT: Missing or invalid required parameters in the request. Also displays if the updated config is for the current month or past months. * NOT_FOUND: The CustomerRepricingConfig specified does not exist or is not associated with the given account. * INTERNAL: Any non-user error related to technical issues in the backend. In this case, contact Cloud Channel support. Return Value: If successful, the updated CustomerRepricingConfig resource, otherwise returns an error.",
      operationId: 'cloudchannel.accounts.customers.customerRepricingConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersListParams,
    query: V1Model.cloudchannelAccountsCustomersListQuery,
    response: { 200: 'GoogleCloudChannelV1ListCustomersResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'List Customers. Possible error codes: * PERMISSION_DENIED: The reseller account making the request is different from the reseller account in the API request. * INVALID_ARGUMENT: Required request parameters are missing or invalid. Return value: List of Customers, or an empty list if there are no customers.',
      operationId: 'cloudchannel.accounts.customers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/customers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersCreateParams,
    query: V1Model.cloudchannelAccountsCustomersCreateQuery,
    body: 'GoogleCloudChannelV1Customer',
    response: { 200: 'GoogleCloudChannelV1Customer' },
    detail: {
      tags: ['accounts'],
      description:
        "Creates a new Customer resource under the reseller or distributor account. Possible error codes: * PERMISSION_DENIED: The reseller account making the request is different from the reseller account in the API request. * INVALID_ARGUMENT: * Required request parameters are missing or invalid. * Domain field value doesn't match the primary email domain. Return value: The newly created Customer resource.",
      operationId: 'cloudchannel.accounts.customers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/customers:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersImportParams,
    query: V1Model.cloudchannelAccountsCustomersImportQuery,
    body: 'GoogleCloudChannelV1ImportCustomerRequest',
    response: { 200: 'GoogleCloudChannelV1Customer' },
    detail: {
      tags: ['accounts'],
      description:
        "Imports a Customer from the Cloud Identity associated with the provided Cloud Identity ID or domain before a TransferEntitlements call. If a linked Customer already exists and overwrite_if_exists is true, it will update that Customer's data. Possible error codes: * PERMISSION_DENIED: The reseller account making the request is different from the reseller account in the API request. * NOT_FOUND: Cloud Identity doesn't exist or was deleted. * INVALID_ARGUMENT: Required parameters are missing, or the auth_token is expired or invalid. * ALREADY_EXISTS: A customer already exists and has conflicting critical fields. Requires an overwrite. Return value: The Customer.",
      operationId: 'cloudchannel.accounts.customers.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/entitlements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersEntitlementsListParams,
    query: V1Model.cloudchannelAccountsCustomersEntitlementsListQuery,
    response: { 200: 'GoogleCloudChannelV1ListEntitlementsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        "Lists Entitlements belonging to a customer. Possible error codes: * PERMISSION_DENIED: The customer doesn't belong to the reseller. * INVALID_ARGUMENT: Required request parameters are missing or invalid. Return value: A list of the customer's Entitlements.",
      operationId: 'cloudchannel.accounts.customers.entitlements.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/v1/:parent/entitlements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsCustomersEntitlementsCreateParams,
    query: V1Model.cloudchannelAccountsCustomersEntitlementsCreateQuery,
    body: 'GoogleCloudChannelV1CreateEntitlementRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['accounts'],
      description:
        "Creates an entitlement for a customer. Possible error codes: * PERMISSION_DENIED: The customer doesn't belong to the reseller. * INVALID_ARGUMENT: * Required request parameters are missing or invalid. * There is already a customer entitlement for a SKU from the same product family. * INVALID_VALUE: Make sure the OfferId is valid. If it is, contact Google Channel support for further troubleshooting. * NOT_FOUND: The customer or offer resource was not found. * ALREADY_EXISTS: * The SKU was already purchased for the customer. * The customer's primary email already exists. Retry after changing the customer's primary contact email. * CONDITION_NOT_MET or FAILED_PRECONDITION: * The domain required for purchasing a SKU has not been verified. * A pre-requisite SKU required to purchase an Add-On SKU is missing. For example, Google Workspace Business Starter is required to purchase Vault or Drive. * (Developer accounts only) Reseller and resold domain must meet the following naming requirements: * Domain names must start with goog-test. * Domain names must include the reseller domain. * INTERNAL: Any non-user error related to a technical issue in the backend. Contact Cloud Channel support. * UNKNOWN: Any non-user error related to a technical issue in the backend. Contact Cloud Channel support. Return value: The ID of a long-running operation. To get the results of the operation, call the GetOperation method of CloudChannelOperationsService. The Operation metadata will contain an instance of OperationMetadata.",
      operationId: 'cloudchannel.accounts.customers.entitlements.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/offers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsOffersListParams,
    query: V1Model.cloudchannelAccountsOffersListQuery,
    response: { 200: 'GoogleCloudChannelV1ListOffersResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists the Offers the reseller can sell. Possible error codes: * INVALID_ARGUMENT: Required request parameters are missing or invalid.',
      operationId: 'cloudchannel.accounts.offers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/v1/:parent/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelAccountsReportsListParams,
    query: V1Model.cloudchannelAccountsReportsListQuery,
    response: { 200: 'GoogleCloudChannelV1ListReportsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists the reports that RunReportJob can run. These reports include an ID, a description, and the list of columns that will be in the result.',
      operationId: 'cloudchannel.accounts.reports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.reports.usage.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.reports.usage.readonly'],
        },
      ],
    },
  })
  .get('/v1/:parent/skus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudchannelProductsSkusListParams,
    query: V1Model.cloudchannelProductsSkusListQuery,
    response: { 200: 'GoogleCloudChannelV1ListSkusResponse' },
    detail: {
      tags: ['products'],
      description:
        'Lists the SKUs for a product the reseller is authorized to sell. Possible error codes: * INVALID_ARGUMENT: Required request parameters are missing or invalid.',
      operationId: 'cloudchannel.products.skus.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
