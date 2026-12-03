import { Elysia, t } from 'elysia'
import {
  AccountReviewStatusSchema,
  ApplicationNodeSchema,
  BusinessScheduleSchema,
  BusinessVerificationStatusSchema,
  ContactResponseSchema,
  DCCConfigSchema,
  GraphAPIErrorSchema,
  GroupInfoSchema,
  MessageResponseSchema,
  MessageResponseItemSchema,
  MessageTemplateSchema,
  OBOMobilityIntentNodeSchema,
  OnBehalfOfBusinessInfoSchema,
  OwnershipTypeSchema,
  PhoneNumberSchema,
  PhoneNumberInfoSchema,
  PhoneNumberStatusUpdateRequestSchema,
  PreVerifiedPhoneNumberValidationSchema,
  SubscribedAppSchema,
  SuccessResponseSchema,
  WAAPIBusinessGlobalSearchStateStatusSchema,
  WebhookConfigurationSchema,
  WhatsAppAccountNumberSchema,
  WhatsAppAccountNumberStatusSchema,
  WhatsAppBusinessAccountSchema,
  WhatsAppBusinessAccountMigrationIntentSchema,
  WhatsAppBusinessAccountMigrationStatusSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessAccountToNumberStatusSchema,
  WhatsAppBusinessApiDataSchema,
  WhatsAppBusinessBotSchema,
  WhatsAppBusinessBotCommandSchema,
  WhatsAppBusinessProfileNodeSchema,
  WhatsAppBusinessProfileUpdateRequestSchema,
  WhatsAppBusinessProfileUpdateResponseSchema,
  WhatsAppBusinessSandboxEligibilitySchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionPendingStatusSchema,
  WhatsAppBusinessSolutionStatusSchema,
  WhatsAppBusinessVerticalSchema,
  WhatsAppCodeVerificationStatusSchema,
  WhatsAppDisplayNameStatusSchema,
  WhatsAppPhoneNumberQualityRatingSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    AccountReviewStatus: AccountReviewStatusSchema,
    ApplicationNode: ApplicationNodeSchema,
    BusinessSchedule: BusinessScheduleSchema,
    BusinessVerificationStatus: BusinessVerificationStatusSchema,
    ContactResponse: ContactResponseSchema,
    DCCConfig: DCCConfigSchema,
    GraphAPIError: GraphAPIErrorSchema,
    GroupInfo: GroupInfoSchema,
    MessageResponse: MessageResponseSchema,
    MessageResponseItem: MessageResponseItemSchema,
    MessageTemplate: MessageTemplateSchema,
    OBOMobilityIntentNode: OBOMobilityIntentNodeSchema,
    OnBehalfOfBusinessInfo: OnBehalfOfBusinessInfoSchema,
    OwnershipType: OwnershipTypeSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberInfo: PhoneNumberInfoSchema,
    PhoneNumberStatusUpdateRequest: PhoneNumberStatusUpdateRequestSchema,
    PreVerifiedPhoneNumberValidation: PreVerifiedPhoneNumberValidationSchema,
    SubscribedApp: SubscribedAppSchema,
    SuccessResponse: SuccessResponseSchema,
    WAAPIBusinessGlobalSearchStateStatus: WAAPIBusinessGlobalSearchStateStatusSchema,
    WebhookConfiguration: WebhookConfigurationSchema,
    WhatsAppAccountNumber: WhatsAppAccountNumberSchema,
    WhatsAppAccountNumberStatus: WhatsAppAccountNumberStatusSchema,
    WhatsAppBusinessAccount: WhatsAppBusinessAccountSchema,
    WhatsAppBusinessAccountMigrationIntent: WhatsAppBusinessAccountMigrationIntentSchema,
    WhatsAppBusinessAccountMigrationStatus: WhatsAppBusinessAccountMigrationStatusSchema,
    WhatsAppBusinessAccountPermissionTask: WhatsAppBusinessAccountPermissionTaskSchema,
    WhatsAppBusinessAccountToNumberStatus: WhatsAppBusinessAccountToNumberStatusSchema,
    WhatsAppBusinessApiData: WhatsAppBusinessApiDataSchema,
    WhatsAppBusinessBot: WhatsAppBusinessBotSchema,
    WhatsAppBusinessBotCommand: WhatsAppBusinessBotCommandSchema,
    WhatsAppBusinessProfileNode: WhatsAppBusinessProfileNodeSchema,
    WhatsAppBusinessProfileUpdateRequest: WhatsAppBusinessProfileUpdateRequestSchema,
    WhatsAppBusinessProfileUpdateResponse: WhatsAppBusinessProfileUpdateResponseSchema,
    WhatsAppBusinessSandboxEligibility: WhatsAppBusinessSandboxEligibilitySchema,
    WhatsAppBusinessSolution: WhatsAppBusinessSolutionSchema,
    WhatsAppBusinessSolutionPendingStatus: WhatsAppBusinessSolutionPendingStatusSchema,
    WhatsAppBusinessSolutionStatus: WhatsAppBusinessSolutionStatusSchema,
    WhatsAppBusinessVertical: WhatsAppBusinessVerticalSchema,
    WhatsAppCodeVerificationStatus: WhatsAppCodeVerificationStatusSchema,
    WhatsAppDisplayNameStatus: WhatsAppDisplayNameStatusSchema,
    WhatsAppPhoneNumberQualityRating: WhatsAppPhoneNumberQualityRatingSchema,
  })
  .get('/:Version/:Business-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getBusinessPortfolioSpecificFieldsParams,
    query: RootModel.getBusinessPortfolioSpecificFieldsQuery,
    headers: RootModel.getBusinessPortfolioSpecificFieldsHeaders,
    response: { 200: RootModel.getBusinessPortfolioSpecificFieldsResponse200 },
    detail: {
      tags: ['Business Portfolio'],
      summary: 'Get Business Portfolio (Specific Fields)',
      description:
        'Endpoint reference: [Business](https://developers.facebook.com/docs/marketing-api/reference/business/)',
      operationId: 'getBusinessPortfolioSpecificFields',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Phone-Number-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getPhoneNumberByIdParams,
    query: RootModel.getPhoneNumberByIdQuery,
    headers: RootModel.getPhoneNumberByIdHeaders,
    response: {
      200: 'PhoneNumberInfo',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Retrieve WhatsApp Business Phone Number Information',
      description:
        "Retrieve comprehensive information about a WhatsApp Business phone number using its unique ID (CSID).\nThis endpoint provides phone number status, verification details, quality metrics, and configuration information.\n\n**Core Information Returned:**\n- Phone number ID and display format\n- Verification status and verified business name\n- Quality rating based on message delivery performance\n- Code verification status for two-step verification\n- Display name certification status (when requested)\n\n**Quality Rating System:**\nThe quality rating reflects how recipients have been receiving messages from this phone number:\n- **GREEN**: High quality - messages are being delivered and engaged with well\n- **YELLOW**: Medium quality - some delivery or engagement issues detected\n- **RED**: Low quality - significant delivery or engagement problems\n- **NA**: Quality rating not yet determined (new phone numbers)\n\n**Display Name Status:**\nWhen requesting the `name_status` field, you'll receive the current verification status:\n- **APPROVED**: Business display name has been verified and is ready to use\n- **AVAILABLE_WITHOUT_REVIEW**: Display name is ready to use without additional review\n- **DECLINED**: Business display name verification was rejected\n- **EXPIRED**: Display name approval has expired\n- **PENDING_REVIEW**: Display name verification request is under review\n- **NONE**: No display name verification request exists\n\n**Code Verification Status:**\nIndicates the two-step verification status:\n- **VERIFIED**: Phone number has completed two-step verification\n- **UNVERIFIED**: Two-step verification is pending or incomplete\n\n**Use Cases:**\n- Monitor phone number quality and delivery performance\n- Check verification and display name status\n- Validate phone number configuration before sending messages\n- Retrieve display information for business profiles\n- Audit phone number compliance and status\n\nFor more information on quality ratings, see [WhatsApp Business Account Message Quality Rating](https://www.facebook.com/business/help/896873687365001).\n",
      operationId: 'getPhoneNumberById',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updatePhoneNumberStatusParams,
    headers: RootModel.updatePhoneNumberStatusHeaders,
    body: 'PhoneNumberStatusUpdateRequest',
    response: {
      200: RootModel.updatePhoneNumberStatusResponse200,
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Update WhatsApp Business Account Phone Number Status and Configuration',
      description:
        'Update the status and configuration of a WhatsApp Business Account phone number.\nThis endpoint supports comprehensive phone number management including status updates,\nwebhook configuration, security settings, and business profile management.\n\n**Supported Operations:**\n- Update connection status between WhatsApp Business Account and phone number\n- Configure webhook endpoints for message delivery notifications\n- Set up two-step verification and security notifications\n- Update display names for name verification\n- Configure search visibility and privacy settings\n- Set username for the WhatsApp Business Account\n- Override webhook callback URIs for message notifications\n\n**Business Logic Requirements:**\n- App must be linked to the WhatsApp Business Account\n- Webhook subscription must exist before configuring callback URI overrides\n- Callback URI verification is performed for external URLs\n- Internal URLs are allowed for development environments\n\n**Rate Limiting:**\nWhatsApp use case throttling applies. Use appropriate retry logic with exponential backoff.\n\n**Security Validations:**\n- App-to-WABA linking validation enforced\n- Webhook callback URI verification required for external URLs\n- Business integration system user checks for AI bot onboarding\n- Capability checks for first-party app access\n',
      operationId: 'updatePhoneNumberStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:group_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getGroupInfoParams,
    query: RootModel.getGroupInfoQuery,
    headers: RootModel.getGroupInfoHeaders,
    response: { 200: 'GroupInfo' },
    detail: {
      tags: [],
      summary: 'Get Group Info',
      description: 'Retrieve metadata about a single group',
      operationId: 'getGroupInfo',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:group_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateGroupSettingsParams,
    headers: RootModel.updateGroupSettingsHeaders,
    body: RootModel.updateGroupSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Group Settings',
      description: 'Update the subject, description, and photo of a group',
      operationId: 'updateGroupSettings',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteGroupParams,
    headers: RootModel.deleteGroupHeaders,
    response: { 200: RootModel.deleteGroupResponse200 },
    detail: {
      tags: [],
      summary: 'Delete Group',
      description: 'Delete the group and remove all participants, including the business',
      operationId: 'deleteGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Media-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.retrieveMediaUrlParams,
    query: RootModel.retrieveMediaUrlQuery,
    headers: RootModel.retrieveMediaUrlHeaders,
    response: { 200: RootModel.retrieveMediaUrlResponse200 },
    detail: {
      tags: ['Media'],
      summary: 'Retrieve Media URL',
      description:
        'To retrieve your media’s URL, make a **GET** call to **`/{{Media-ID}}`**. Use the returned URL to download the media file. Note that clicking this URL (i.e. performing a generic GET) will not return the media; you must include an access token. For more information, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).\n\nYou can also use the optional query **`?phone_number_id`** for **`Retrieve Media URL`** and **`Delete Media`**. This parameter checks to make sure the media belongs to the phone number before retrieval or deletion.\n\n#### Response\n\nA successful response includes an object with a media URL. The URL is only valid for 5 minutes. To use this URL, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).',
      operationId: 'retrieveMediaUrl',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:Media-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteMediaParams,
    query: RootModel.deleteMediaQuery,
    headers: RootModel.deleteMediaHeaders,
    response: { 200: RootModel.deleteMediaResponse200 },
    detail: {
      tags: ['Media'],
      summary: 'Delete Media',
      description:
        'To delete media, make a **DELETE** call to the ID of the media you want to delete.\n\n## Prerequisites\n- [User Access Token](https://developers.facebook.com/docs/facebook-login/access-tokens#usertokens) with **`whatsapp_business_messaging`** permission\n- Media object ID from either uploading media endpoint or media message Webhooks',
      operationId: 'deleteMedia',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Media-URL', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.downloadMediaParams,
    headers: RootModel.downloadMediaHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Media'],
      summary: 'Download Media',
      description:
        'Download media files using URLs obtained from media retrieval endpoints.\nRequires User Access Token with whatsapp_business_messaging permission.\nMedia URLs expire after 5 minutes and must be re-retrieved if expired.\nReturns binary content with appropriate MIME type headers.\n',
      operationId: 'downloadMedia',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Migration-Intent-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getMigrationIntentDetailsParams,
    query: RootModel.getMigrationIntentDetailsQuery,
    headers: RootModel.getMigrationIntentDetailsHeaders,
    response: {
      200: 'WhatsAppBusinessAccountMigrationIntent',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Migration Intent'],
      summary: 'Get Migration Intent Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Account migration intent,\nincluding its current status and migration information.\n\n\n**Use Cases:**\n- Monitor migration intent lifecycle and status changes\n- Verify migration intent configuration and current state\n- Check migration progress and completion status\n- Retrieve migration intent details for business workflows\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMigration intent details can be cached for short periods, but status information may change\nfrequently during migration processes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getMigrationIntentDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Pre-Verified-Phone-Number-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getPreVerifiedPhoneNumberDetailsParams,
    query: RootModel.getPreVerifiedPhoneNumberDetailsQuery,
    headers: RootModel.getPreVerifiedPhoneNumberDetailsHeaders,
    response: {
      200: 'PreVerifiedPhoneNumberValidation',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Pre-Verified Phone Numbers'],
      summary: 'Get Pre-Verified Phone Number Details',
      description:
        'Retrieve details about a specific pre-verified phone number, including validation\nstatus, formatting information, and any associated error messages.\n\n\n**Use Cases:**\n- Check validation status of a pre-verified phone number\n- Retrieve formatted display version of the phone number\n- Get country code and formatting information\n- Troubleshoot validation errors\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPhone number details can be cached for moderate periods, but validation status may\nchange. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumberDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:Pre-Verified-Phone-Number-ID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.deletePreVerifiedPhoneNumberParams,
    headers: RootModel.deletePreVerifiedPhoneNumberHeaders,
    response: {
      200: RootModel.deletePreVerifiedPhoneNumberResponse200,
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Pre-Verified Phone Numbers'],
      summary: 'Delete Pre-Verified Phone Number',
      description:
        'Delete a pre-verified phone number from the system. This operation removes the\nphone number from your pre-verified list and cannot be undone.\n\n\n**Use Cases:**\n- Remove phone numbers that are no longer needed\n- Clean up invalid or incorrect pre-verified phone numbers\n- Manage phone number lifecycle and cleanup\n\n\n**Important Notes:**\n- This operation is irreversible\n- Deleted phone numbers cannot be recovered\n- Ensure the phone number is not in active use before deletion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'deletePreVerifiedPhoneNumber',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Solution-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getSolutionDetailsParams,
    query: RootModel.getSolutionDetailsQuery,
    headers: RootModel.getSolutionDetailsHeaders,
    response: {
      200: 'WhatsAppBusinessSolution',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Multi-Partner Solutions'],
      summary: 'Get Multi-Partner Solution Details',
      description:
        'Retrieve comprehensive details about a Multi-Partner Solution, including its current status,\npending status transitions, ownership information, and granted permissions.\n\n\n**Use Cases:**\n- Monitor solution lifecycle and status changes\n- Verify solution configuration before business onboarding\n- Check pending approval requests and status transitions\n- Retrieve solution ownership and permission details\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getSolutionDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:WhatsApp-Account-Number-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getWhatsAppAccountNumberDetailsParams,
    query: RootModel.getWhatsAppAccountNumberDetailsQuery,
    headers: RootModel.getWhatsAppAccountNumberDetailsHeaders,
    response: {
      200: 'WhatsAppAccountNumber',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Account Numbers'],
      summary: 'Get WhatsApp Account Number Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Account Number, including its current status,\nverification information, quality rating, and configuration settings.\n\n**Use Cases:**\n- Monitor account number status and quality rating\n- Verify account number configuration before messaging operations\n- Check verification and approval status\n- Retrieve display name and business profile information\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount number details can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppAccountNumberDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Flow-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getFlowParams,
    query: RootModel.getFlowQuery,
    headers: RootModel.getFlowHeaders,
    response: { 200: RootModel.getFlowResponse200 },
    detail: {
      tags: ['Flows', 'Get Endpoint Metrics'],
      summary: 'Get Flow',
      description: 'Can request specific fields by enabling the \\`fields\\` query param',
      operationId: 'getFlow',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Flow-ID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateFlowMetadataParams,
    headers: RootModel.updateFlowMetadataHeaders,
    body: RootModel.updateFlowMetadataBody,
    response: { 200: RootModel.updateFlowMetadataResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'Update Flow Metadata',
      description: 'Update Flow Metadata',
      operationId: 'updateFlowMetadata',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:Flow-ID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteFlowParams,
    headers: RootModel.deleteFlowHeaders,
    response: { 200: RootModel.deleteFlowResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'Delete Flow',
      description:
        'Deletes the flow entirely. This action is not reversible. Only a DRAFT flow can be deleted.',
      operationId: 'deleteFlow',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:OBO-Mobility-Intent-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getOBOMobilityIntentParams,
    query: RootModel.getOBOMobilityIntentQuery,
    headers: RootModel.getOBOMobilityIntentHeaders,
    response: {
      200: 'OBOMobilityIntentNode',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['OBO Mobility Intent'],
      summary: 'Get OBO Mobility Intent Details',
      description:
        'Retrieve details for a specific OBO Mobility Intent Node. This endpoint provides\ncomprehensive information about the mobility intent, including current status,\nassociated WABA and solution details, and operation history.\n\n\n**Use Cases:**\n- Monitor status of ongoing mobility operations\n- Retrieve mobility intent configuration details\n- Audit mobility operation progress\n- Verify operation parameters and settings\n\n\n**Response Fields:**\nThe response includes the complete OBO Mobility Intent Node with all available\nfields including id, waba, solution, status, and timestamps.\n',
      operationId: 'getOBOMobilityIntent',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:TEMPLATE_ID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getTemplateByIdDefaultFieldsParams,
    headers: RootModel.getTemplateByIdDefaultFieldsHeaders,
    response: { 200: RootModel.getTemplateByIdDefaultFieldsResponse200 },
    detail: {
      tags: ['Templates'],
      summary: 'Get template by ID (default fields)',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
      operationId: 'getTemplateByIdDefaultFields',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:TEMPLATE_ID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.editTemplateParams,
    headers: RootModel.editTemplateHeaders,
    body: RootModel.editTemplateBody,
    response: { 200: RootModel.editTemplateResponse200 },
    detail: {
      tags: ['Templates'],
      summary: 'Edit template',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
      operationId: 'editTemplate',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:WABA-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getWhatsAppBusinessAccountDetailsParams,
    query: RootModel.getWhatsAppBusinessAccountDetailsQuery,
    headers: RootModel.getWhatsAppBusinessAccountDetailsHeaders,
    response: {
      200: 'WhatsAppBusinessAccount',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Account'],
      summary: 'Get WhatsApp Business Account Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Account, including its\nconfiguration, status, and settings.\n\n**Use Cases:**\n- Retrieve WhatsApp Business Account configuration and details\n- Monitor account status and verification state\n- Check account ownership and business information\n- Validate account state before messaging operations\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount details can be cached for moderate periods, but verification status may change.\nImplement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateWhatsAppBusinessAccountParams,
    headers: RootModel.updateWhatsAppBusinessAccountHeaders,
    body: RootModel.updateWhatsAppBusinessAccountBody,
    response: {
      200: RootModel.updateWhatsAppBusinessAccountResponse200,
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Account'],
      summary: 'Update WhatsApp Business Account',
      description:
        'Update configuration and settings for a WhatsApp Business Account.\n\n**Use Cases:**\n- Update WhatsApp Business Account name and configuration\n- Modify account settings and preferences\n- Update business information and verification details\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'updateWhatsAppBusinessAccount',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:WABA-Bot-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getWhatsAppBusinessBotDetailsParams,
    query: RootModel.getWhatsAppBusinessBotDetailsQuery,
    headers: RootModel.getWhatsAppBusinessBotDetailsHeaders,
    response: {
      200: 'WhatsAppBusinessBot',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Bot'],
      summary: 'Get WhatsApp Business Bot Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Bot, including its prompts,\ncommands, and welcome message configuration.\n\n\n**Use Cases:**\n- Retrieve bot configuration and automated response settings\n- Monitor available bot commands and their descriptions\n- Check welcome message enablement status\n- Validate bot state before implementing automation\n- Audit bot configuration for business compliance\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBot details can be cached for moderate periods, but configuration may change\nwhen bot settings are updated. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessBotDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:WhatsApp-Business-Profile-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.getWhatsAppBusinessProfileDetailsParams,
    query: RootModel.getWhatsAppBusinessProfileDetailsQuery,
    headers: RootModel.getWhatsAppBusinessProfileDetailsHeaders,
    response: {
      200: 'WhatsAppBusinessProfileNode',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Profiles'],
      summary: 'Get WhatsApp Business Profile Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Profile, including business information,\ncontact details, and profile configuration.\n\n\n**Use Cases:**\n- Retrieve business profile information and metadata\n- Verify profile configuration and contact details\n- Check profile status and business information\n- Validate profile state before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nProfile details can be cached for moderate periods, but business information may change\noccasionally. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessProfileDetails',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WhatsApp-Business-Profile-ID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateWhatsAppBusinessProfileParams,
    headers: RootModel.updateWhatsAppBusinessProfileHeaders,
    body: 'WhatsAppBusinessProfileUpdateRequest',
    response: {
      200: 'WhatsAppBusinessProfileUpdateResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Profiles'],
      summary: 'Update WhatsApp Business Profile',
      description:
        'Update the WhatsApp Business Profile information such as business description, email, address,\nand other profile details. This operation corresponds to the GraphWhatsAppBusinessProfilePost functionality.\n\n\n**Use Cases:**\n- Update business profile information and metadata\n- Modify contact details and business description\n- Change business vertical classification\n- Update website URLs and profile picture\n- Maintain current business profile information\n\n\n**Profile Picture Upload:**\nIt is recommended to use the Resumable Upload API to obtain an upload ID, then use this\nupload ID to obtain the picture handle for the `profile_picture_handle` field.\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'updateWhatsAppBusinessProfile',
      security: [{ bearerAuth: [] }],
    },
  })
