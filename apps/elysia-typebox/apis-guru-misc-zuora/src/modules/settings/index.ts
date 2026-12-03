import { Elysia } from 'elysia'
import {
  BodyInSettingValueReponseSchema,
  BodyInSettingValueRequestSchema,
  ChildrenSettingValueRequestSchema,
  ListAllSettingsResponseSchema,
  SettingItemHttpOperationSchema,
  SettingItemHttpRequestParameterSchema,
  SettingItemWithOperationsInformationSchema,
  SettingValueRequestSchema,
  SettingValueResponseSchema,
  SettingValueResponseWrapperSchema,
  SettingsBatchRequestSchema,
  SettingsBatchResponseSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    BodyInSettingValueReponse: BodyInSettingValueReponseSchema,
    BodyInSettingValueRequest: BodyInSettingValueRequestSchema,
    ChildrenSettingValueRequest: ChildrenSettingValueRequestSchema,
    ListAllSettingsResponse: ListAllSettingsResponseSchema,
    SettingItemHttpOperation: SettingItemHttpOperationSchema,
    SettingItemHttpRequestParameter: SettingItemHttpRequestParameterSchema,
    SettingItemWithOperationsInformation: SettingItemWithOperationsInformationSchema,
    SettingValueRequest: SettingValueRequestSchema,
    SettingValueResponse: SettingValueResponseSchema,
    SettingValueResponseWrapper: SettingValueResponseWrapperSchema,
    SettingsBatchRequest: SettingsBatchRequestSchema,
    SettingsBatchResponse: SettingsBatchResponseSchema,
  })
  .post('/settings/batch-requests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.POST_ProcessSettingsBatchRequestHeaders,
    body: 'SettingsBatchRequest',
    response: { 200: 'SettingsBatchResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Submit settings requests',
      description:
        'Submit a batch of settings requests by this single API operation.\n\nBy default, one batch settings request can contain a maximum of 100 single operation requests, including: \n* All the single requests in the process batch settings request.\n* All the children requests of the single requests.\n\nThis maximum value is configurable.\n',
      operationId: 'POST_ProcessSettingsBatchRequest',
    },
  })
  .get('/settings/listing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.GET_ListAllSettingsHeaders,
    response: { 200: 'ListAllSettingsResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'List all settings',
      description:
        'Get a list of all available settings in your tenant. \n\nThe response message is by default in JSON format. If you want to receive all the availabe settings in csv format, include `Accept` in the header parameters and set it to `application/csv`.\n            \nSee a [200 response sample in JSON format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.json).\n\nSee a [200 response sample in CSV format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.csv).\n\nYou can find a specific operate of an available setting item in your tenant from the 200 response body of this call. See the following tutorials of Settings API for how to operate on a specifc setting item.\n\n * Billing Rules:\n   * [Get a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AA_Get_a_specific_setting_-_Billing_Rules)\n   * [Update a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AB_Update_a_specific_setting_-_Billing_Rules)\n * Age Buckets:\n   * [Get Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Age_Buckets)\n   * [Update Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Update_Age_Buckets)\n * Invoice Templates:\n   * [Get a specific Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Invoice_Template)\n   * [Get all Invoice Templates](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Invoice_Templates)\n   * [Create a new Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Invoice_Template)\n * Communications Profiles:\n   * [Get all Communication Profiles](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Communication_Profiles)\n   * [Create a new Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Communication_Profile)\n   * [Modify a Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Modify_a_Communication_Profile)\n   * [Get all Notifications under a particular Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Notifications_under_a_particular_Communication_Profile)\n * Chart of Accounts:\n   * [Get Chart of Accounts](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Chart_of_Accounts)\n   * [Add a new Chart of Account](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Add_a_new_Chart_of_Account)\n * Quote Templates:\n   * [Get all Quote Templates](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_all_Quote_Templates)\n   * [Get a specific Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Quote_Template)\n   * [Create a new Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Quote_Template)\n * Custom Fields:\n   * [View all custom fields](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_all_custom_fields)\n   * [View custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_custom_fields_of_a_specific_object)\n   * [Update custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Update_custom_fields_of_a_specific_object)\n',
      operationId: 'GET_ListAllSettings',
    },
  })
