import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesUnitMillisSchema,
  TypesUuidSchema,
  LicenseTypesLicenseSchema,
  LicenseTypesLicenseStatusSchema,
  LicenseTypesLicenseTypeSchema,
  LicenseGetLicenseInformationSchema,
  LicensePostAcknowledgementSchema,
} from '../../components/schemas'
import { LicenseModel } from './model'

export const license = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesUuid: TypesUuidSchema,
    LicenseTypesLicense: LicenseTypesLicenseSchema,
    LicenseTypesLicenseStatus: LicenseTypesLicenseStatusSchema,
    LicenseTypesLicenseType: LicenseTypesLicenseTypeSchema,
    LicenseGetLicenseInformation: LicenseGetLicenseInformationSchema,
    LicensePostAcknowledgement: LicensePostAcknowledgementSchema,
  })
  .get('/_license', ({ query }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licenseGetQuery,
    response: { 200: LicenseModel.licenseGetResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Get license information',
      description:
        'Get information about your Elastic license including its type, its status, when it was issued, and when it expires.\n\n>info\n> If the master node is generating a new cluster state, the get license API may return a `404 Not Found` response.\n> If you receive an unexpected 404 response after cluster startup, wait a short period and retry the request.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get',
    },
  })
  .put('/_license', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licensePostQuery,
    body: LicenseModel.licensePostBody,
    response: { 200: LicenseModel.licensePostResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Update the license',
      description:
        'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post',
    },
  })
  .post('/_license', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licensePost1Query,
    body: LicenseModel.licensePost1Body,
    response: { 200: LicenseModel.licensePost1Response200 },
    detail: {
      tags: ['license'],
      summary: 'Update the license',
      description:
        'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-1',
    },
  })
  .delete('/_license', ({ query }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licenseDeleteQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['license'],
      summary: 'Delete the license',
      description:
        'When the license expires, your subscription level reverts to Basic.\n\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-delete',
    },
  })
  .get('/_license/basic_status', () => { throw new Error('Not implemented') }, {
    response: { 200: LicenseModel.licenseGetBasicStatusResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Get the basic license status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get-basic-status',
    },
  })
  .get('/_license/trial_status', () => { throw new Error('Not implemented') }, {
    response: { 200: LicenseModel.licenseGetTrialStatusResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Get the trial status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'license-get-trial-status',
    },
  })
  .post('/_license/start_basic', ({ query }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licensePostStartBasicQuery,
    response: { 200: LicenseModel.licensePostStartBasicResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Start a basic license',
      description:
        'Start an indefinite basic license, which gives access to all the basic features.\n\nNOTE: In order to start a basic license, you must not currently have a basic license.\n\nIf the basic license does not support all of the features that are available with your current license, however, you are notified in the response.\nYou must then re-submit the API request with the `acknowledge` parameter set to `true`.\n\nTo check the status of your basic license, use the get basic license API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-start-basic',
    },
  })
  .post('/_license/start_trial', ({ query }) => { throw new Error('Not implemented') }, {
    query: LicenseModel.licensePostStartTrialQuery,
    response: { 200: LicenseModel.licensePostStartTrialResponse200 },
    detail: {
      tags: ['license'],
      summary: 'Start a trial',
      description:
        'Start a 30-day trial, which gives access to all subscription features.\n\nNOTE: You are allowed to start a trial only if your cluster has not already activated a trial for the current major product version.\nFor example, if you have already activated a trial for v8.0, you cannot start a new trial until v9.0. You can, however, request an extended trial at https://www.elastic.co/trialextension.\n\nTo check the status of your trial, use the get trial status API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'license-post-start-trial',
    },
  })
