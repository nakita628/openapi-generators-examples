import { Elysia, t } from 'elysia'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.accountsQuery,
    response: { 200: AccountsModel.accountsResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'List sub accounts',
      description:
        'List all the sub accounts that have been created by a master account.<br><br>Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts. Email the partner programs team at **partner-success@zoom.us** for more details.\n\n<br>**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:read:admin`\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'accounts',
    },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountsModel.accountCreateBody,
    response: { 201: AccountsModel.accountCreateResponse201, 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a sub account',
      description:
        'Create a sub account under a master account. Your account must be a master account in order to create sub accounts. \n<br><br>Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts. Email the partner programs team at partner-success@zoom.us. for more details. Please note that the created account user will receive a confirmation email.<br><br>\n<br>\n**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ',
      operationId: 'accountCreate',
    },
  })
  .get('/accounts/:accountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountParams,
    response: { 200: AccountsModel.accountResponse200, 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get sub account details',
      description:
        "Get details of a sub account that is listed under a master account. Your account must be a master account in order to retrieve sub accounts' details. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and create sub accounts. Email the partner programs team at **partner-success@zoom.us** for more details.\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n \n",
      operationId: 'account',
    },
  })
  .delete('/accounts/:accountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountDisassociateParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Disassociate a sub account',
      description:
        'Disassociate a sub account from its master account. This will leave the sub account intact but it will no longer be associated with the master account.<br>  \n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis).<br><br>\n\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ',
      operationId: 'accountDisassociate',
    },
  })
  .get('/accounts/:accountId/billing', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountBillingParams,
    response: { 200: AccountsModel.accountBillingResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Get billing information',
      description:
        "Get [billing information](https://support.zoom.us/hc/en-us/articles/201363263-About-Billing) of a sub account.<br><br>Only master accounts can use this API. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**:`billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n",
      operationId: 'accountBilling',
    },
  })
  .patch('/accounts/:accountId/billing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountBillingUpdateParams,
    body: AccountsModel.accountBillingUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Update billing information',
      description:
        "Update [billing information](https://support.zoom.us/hc/en-us/articles/201363263-About-Billing) of a sub account.<br><br>\nThis API can only be used by master accounts that pay all billiing charges of their associated sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**:`billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n",
      operationId: 'accountBillingUpdate',
    },
  })
  .get('/accounts/:accountId/billing/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountBillingInvoicesParams,
    query: AccountsModel.accountBillingInvoicesQuery,
    response: { 200: AccountsModel.accountBillingInvoicesResponse200, 400: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'List billing invoices',
      description:
        "List [invoices](https://support.zoom.us/hc/en-us/articles/207276556-Viewing-your-invoice-history#h_6710542f-23cc-4059-9cc7-ff02bec7314e) of a Zoom account.\n\nTo list a regular Zoom account's invoices or a master account's invoices, provide `me` as the value of the `accountId` path parameter. To list a sub account's invoices, provide the account ID of the sub account in the `accountId` path parameter. \n\n**Prerequisites:**\n* Account must be enrolled in Pro or a higher plan.<br>\n\n**Scope**:`billing:master`<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Additional Rate Limit:** You can make **one** API request per account(`accountId`) every **five** minutes until the daily limit is reached. This API has a daily limit of **6** requests per account(`accountId`).",
      operationId: 'accountBillingInvoices',
    },
  })
  .get('/accounts/:accountId/billing/invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountBillingInvoiceParams,
    response: { 200: AccountsModel.getAccountBillingInvoiceResponse200, 400: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Get invoice details',
      description:
        "Get detailed information about a specific [invoice](https://support.zoom.us/hc/en-us/articles/207276556-Viewing-your-invoice-history#h_6710542f-23cc-4059-9cc7-ff02bec7314e). <br>To retrieve a regular Zoom account's invoice details or a master account's invoice details, provide `me` as the value of `accountId` path parameter. To list a sub account's invoice details, provide the account ID of the sub account in the `accountId` path parameter. \n\n**Prerequisites:**\n* Account must be enrolled in Pro or a higher plan. <br>\n\n**Scope**:`billing:master`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Additional Rate Limit:** You can make **one** API request every **thirty** minutes until the daily limit is reached. This API has a daily limit of **100** requests per **account**.",
      operationId: 'getAccountBillingInvoice',
    },
  })
  .get('/accounts/:accountId/lock_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountLockSettingsParams,
    query: AccountsModel.getAccountLockSettingsQuery,
    response: { 200: AccountsModel.getAccountLockSettingsResponse200, 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get locked settings',
      description:
        "[Account Locked Settings](https://support.zoom.us/hc/en-us/articles/115005269866) allow you turn settings on or off for all users in your account. No user except the account admin or account owner can change these settings. With lock settings, you force the settings on for all users.\nUse this API to retrieve an account's locked settings. \n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled. <br><br>\n**Prerequisites:**\n* Pro or a higher paid account. <br>\n\n**Scope**: `account:read:admin`.\n<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n\n\n\n**Scope:** account:read:admin",
      operationId: 'getAccountLockSettings',
    },
  })
  .patch('/accounts/:accountId/lock_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateAccountLockSettingsParams,
    body: AccountsModel.updateAccountLockSettingsBody,
    response: {
      200: AccountsModel.updateAccountLockSettingsResponse200,
      204: AccountsModel.updateAccountLockSettingsResponse204,
      404: t.Void(),
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Update locked settings',
      description:
        "[Account Locked Settings](https://support.zoom.us/hc/en-us/articles/115005269866) allow you turn settings on or off for all users in your account. No user except the account admin or account owner can change these settings. With lock settings, you force the settings on for all users. Use this API to update an account's locked settings.\n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher paid account. <br>\n\n**Scope:** `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n ",
      operationId: 'updateAccountLockSettings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/accounts/:accountId/managed_domains', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountManagedDomainParams,
    response: { 200: AccountsModel.accountManagedDomainResponse200, 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get managed domains',
      description:
        "Get a sub account's [managed domains](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-).<br><br>\n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled. <br><br>\nTo get managed domains of the master account, provide `me` as the value for accountId in the path parameter. Provide the sub account's Account ID as the value of accountId path parameter to get managed domains of the sub account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope:** `account:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n",
      operationId: 'accountManagedDomain',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/accounts/:accountId/options', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountOptionsUpdateParams,
    body: AccountsModel.accountOptionsUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Update options',
      description:
        "Update a sub account's options under the master account.<br> <aside>Your account must be a master account in order to update the options for sub accounts. Zoom only assigns this privilege to trusted partners. </aside>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled.\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis).<br><br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ",
      operationId: 'accountOptionsUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .put('/accounts/:accountId/owner', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateAccountOwnerParams,
    body: AccountsModel.updateAccountOwnerBody,
    response: { 204: AccountsModel.updateAccountOwnerResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Update the account owner',
      description:
        'The current account owner can [change the owner of an account](https://support.zoom.us/hc/en-us/articles/115005686983-Change-Account-Owner) to another user on the same account.<br> Use this API to change the owner of a sub account.\n \n**Prerequisites**: <br>\n* Account owner or admin permissions of an account.\n* The account making this API request must be on a pro or a hiigher plan with [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) privilege.<br><br>\n\n**Scopes:**  `account:write:admin` or `account:master`<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n<br> ',
      operationId: 'updateAccountOwner',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/accounts/:accountId/phone/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updatePhoneSettingsParams,
    body: AccountsModel.updatePhoneSettingsBody,
    response: { 204: AccountsModel.updatePhoneSettingsResponse204, 401: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Update BYOC settings',
      description:
        'Only [master account owners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) can use this API to enable BYOC(Bring your own carrier) option for a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**: <br>\n* Business or enterprise Account.<br>',
      operationId: 'updatePhoneSettings',
      security: [{ OAuth: [] }],
    },
  })
  .post('/accounts/:accountId/phone/setup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.setUpAccountParams,
    body: AccountsModel.setUpAccountBody,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Set up a Zoom Phone account',
      description:
        'After assigning a Zoom phone license to an account, an admin or account owner can proceed with the [initial Zoom phone set up](https://support.zoom.us/hc/en-us/articles/360001297663-Getting-started-with-Zoom-Phone-admin-#h_5ae26a3a-290c-4a8d-b3b0-6384ed267b13) using this API.\n\n**Scope**:<br>\n* `phone:write:admin` `phone:write`\n\n**Prerequisites**: <br>\n* Pro or a higher paid account with master account option enabled.\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'setUpAccount',
      security: [{ OAuth: [] }],
    },
  })
  .post('/accounts/:accountId/phone/sip_trunk/trunks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.postPhoneSIPTrunkParams,
    body: AccountsModel.postPhoneSIPTrunkBody,
    response: { 201: AccountsModel.postPhoneSIPTrunkResponse201, 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Assign SIP trunks',
      description:
        'Using this API, a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) owner can assign SIP trunk(s) to a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**:<br>\n* Business or enterprise Account.<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'postPhoneSIPTrunk',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/accounts/:accountId/phone/sip_trunk/trunks/:sipTrunkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updatePhoneSIPTrunkParams,
    body: AccountsModel.updatePhoneSIPTrunkBody,
    response: { 204: AccountsModel.updatePhoneSIPTrunkResponse204, 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Update SIP trunk details',
      description:
        'Update details of a SIP trunk that is assigned to a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**:<br>\nBusiness or Enterprise Account.<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'updatePhoneSIPTrunk',
      security: [{ OAuth: [] }],
    },
  })
  .get('/accounts/:accountId/plans', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlansParams,
    response: { 200: AccountsModel.accountPlansResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Get plan Information',
      description:
        "Get plan information of a sub account that is managed by a master account. <br><br>This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes:** `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n ",
      operationId: 'accountPlans',
    },
  })
  .post('/accounts/:accountId/plans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanCreateParams,
    body: AccountsModel.accountPlanCreateBody,
    response: {
      200: AccountsModel.accountPlanCreateResponse200,
      201: AccountsModel.accountPlanCreateResponse201,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      summary: 'Subscribe plans',
      description:
        "Subscribe a sub account to a Zoom plan using your master account. This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes**: `billing:master`<br>\n ",
      operationId: 'accountPlanCreate',
    },
  })
  .put('/accounts/:accountId/plans/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanAddonUpdateParams,
    body: AccountsModel.accountPlanAddonUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Update an additional plan',
      description:
        "Update an additional plan for a sub account.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n<br>**Prerequisites:**<br>\n* Pro or a higher plan with master account enabled.\n* The sub account must be a paid account. The billing charges for the sub account must be paid by the master account.<br><br>\n\n**Scopes**: `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n ",
      operationId: 'accountPlanAddonUpdate',
    },
  })
  .post('/accounts/:accountId/plans/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanAddonCreateParams,
    body: AccountsModel.accountPlanAddonCreateBody,
    response: { 201: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Subscribe additional plan',
      description:
        "Subscribe a sub account to a Zoom addon plan. This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n<br>**Prerequisites:**<br>\n* Pro or a higher plan with master account option enabled.\n* The sub account must be a paid account. The billing charges for the sub account must be paid by its master account.<br><br>\n\n**Scopes**: `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n",
      operationId: 'accountPlanAddonCreate',
    },
  })
  .patch('/accounts/:accountId/plans/addons/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanAddonCancelParams,
    body: AccountsModel.accountPlanAddonCancelBody,
    response: {
      200: t.Void(),
      204: AccountsModel.accountPlanAddonCancelResponse204,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      summary: 'Cancel additional plans',
      description:
        "[Cancel additional plan](https://support.zoom.us/hc/en-us/articles/203634215-How-Do-I-Cancel-My-Subscription-) of a sub account. The cancellation does not provide refund for the current subscription. The service remains active for the current session.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n**Prerequisites:**<br>\n* Pro or a higher plan with master account option enabled.\n* The sub account must be a paid account.<br>\n**Scope:** `billing:master`<br>\n ",
      operationId: 'accountPlanAddonCancel',
      security: [{ OAuth: [] }],
    },
  })
  .put('/accounts/:accountId/plans/base', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanBaseUpdateParams,
    body: AccountsModel.accountPlanBaseUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Update a base plan',
      description:
        "Update a base plan of a sub account. \n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes:** `billing:master`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* The sub account must have a Pro or a higher plan.\n ",
      operationId: 'accountPlanBaseUpdate',
    },
  })
  .patch('/accounts/:accountId/plans/base/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountPlanBaseDeleteParams,
    body: AccountsModel.accountPlanBaseDeleteBody,
    response: {
      200: t.Void(),
      204: AccountsModel.accountPlanBaseDeleteResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      summary: 'Cancel a base plan',
      description:
        "[Cancel a base plan](https://support.zoom.us/hc/en-us/articles/203634215-How-Do-I-Cancel-My-Subscription-) for a sub account.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**Scopes**: `billing:master`<br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* The sub account must have a Pro or a higher plan.\n ",
      operationId: 'accountPlanBaseDelete',
    },
  })
  .get('/accounts/:accountId/plans/usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getPlanUsageParams,
    response: { 200: AccountsModel.getPlanUsageResponse200, 400: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Get plan usage',
      description:
        'Get information on usage of [plans](https://marketplace.zoom.us/docs/api-reference/other-references/plans) of an account. This API supports regular accounts as well as master and sub accounts. To get plan usage of a regular account, use the `account:read:admin` scope and provide “me” as the value of the  `accountId` path parameter.To get plan usage of a master account, provide the keyword "me" as the value of the `accountId` path parameter and use the `billing:master` scope. To get plan usage of a sub account, provide the actual account Id of the sub account as the value of the `accountId` path parameter and use the `billing:master` scope. \n\n**Prerequisite**:<br>\nAccount type: master account on a paid Pro, Business or Enterprise plan.<br>\n**Scope:** `billing:master` for master and sub accounts. `account:read:admin` for regular Zoom accounts.<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'getPlanUsage',
      security: [{ OAuth: [] }],
    },
  })
  .get('/accounts/:accountId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountCloudRecordingParams,
    query: AccountsModel.getAccountCloudRecordingQuery,
    response: { 200: AccountsModel.getAccountCloudRecordingResponse200, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'List recordings of an account',
      description:
        'List [Cloud Recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) available on an Account.\n\n> To access a password protected cloud recording, add an "access_token" parameter to the download URL and provide [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) as the value of the "access_token".\n<br>\n**Prerequisites**:<br>\n* A Pro or a higher paid plan with Cloud Recording option enabled.<br>\n**Scopes**: `recording:read:admin` or `account:read:admin`\n\nIf the scope `recording:read:admin` is used, the Account ID of the Account must be provided in the `accountId` path parameter to list recordings that belong to the Account. This scope only works for sub accounts. \n\nTo list recordings of a master account, the scope must be `account:read:admin` and the value of `accountId` should be `me`.<br>  **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n',
      operationId: 'getAccountCloudRecording',
      security: [{ OAuth: [] }],
    },
  })
  .get('/accounts/:accountId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountSettingsParams,
    query: AccountsModel.accountSettingsQuery,
    response: { 200: AccountsModel.accountSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get settings',
      description:
        'Get the settings of an account.<br>\nTo get the settings of a master account, use `me` as the value for the `accountId` path parameter.<br><br>\n **Prerequisites**:\n * The account must be a paid account.<br>\n**Scopes**: `account:read:admin`\n<br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'accountSettings',
    },
  })
  .patch('/accounts/:accountId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountSettingsUpdateParams,
    query: AccountsModel.accountSettingsUpdateQuery,
    body: AccountsModel.accountSettingsUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Update settings',
      description:
        'Update the settings of a sub account that is under a master account.<br> To update the settings of the master account, use `me` as the value of the `accountId` path parameter.<br><br>\n**Prerequisites**:\n * The sub account must be a paid account.<br>\n**Scopes**: `account:write:admin`\n<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'accountSettingsUpdate',
    },
  })
  .post('/accounts/:accountId/settings/virtual_backgrounds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.uploadVBParams,
    body: AccountsModel.uploadVBBody,
    response: { 201: AccountsModel.uploadVBResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Upload virtual background files',
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_01EJF3YFEWGT8YA0ZJ079JEDQE) for all users on the account to use. \n\n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `account:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'uploadVB',
    },
  })
  .delete('/accounts/:accountId/settings/virtual_backgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.delVBParams,
    query: AccountsModel.delVBQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Delete virtual background files',
      description:
        'Delete existing virtual background file(s) from an account. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `account:write:admin`<br> <br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delVB',
    },
  })
  .get('/accounts/:accountId/sip_trunk/callout_countries', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.listInternalCalloutCountriesParams,
    response: {
      200: AccountsModel.listInternalCalloutCountriesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'List internal call-out countries',
      description:
        'Retrieve the list of internal [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) countries of a master account or a sub account. To list call-out enabled countries of a sub account, provide the account ID of the sub account in the `accountId` path parameter. To list call-out enabled countries of a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'listInternalCalloutCountries',
    },
  })
  .post('/accounts/:accountId/sip_trunk/callout_countries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.addCalloutCountriesParams,
    body: AccountsModel.addCalloutCountriesBody,
    response: { 201: AccountsModel.addCalloutCountriesResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Add internal call-out countries',
      description:
        'Specify the list of [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) countries for a master account or a sub account. To add call-out enabled countries to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To add call-out enabled countries to a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'addCalloutCountries',
    },
  })
  .delete('/accounts/:accountId/sip_trunk/callout_countries/:countryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteInternalCallOutCountryParams,
    response: {
      204: AccountsModel.deleteInternalCallOutCountryResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Delete internal call-out country',
      description:
        'Delete a previously assigned [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) country from a master account or a sub account. To remove call-out country from a sub account, provide the account ID of the sub account in the `accountId` path parameter. To remove call-out country from a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'deleteInternalCallOutCountry',
    },
  })
  .get('/accounts/:accountId/sip_trunk/internal_numbers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.listInternalNumbersParams,
    query: AccountsModel.listInternalNumbersQuery,
    response: { 200: AccountsModel.listInternalNumbersResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'List internal numbers',
      description:
        'This API allows a master account with SIP Connected Audio plan to list internal phone numbers (i.e., numbers that are not provided by Zoom but are owned by the organization consuming the API) assigned to a master account or a sub account.<br><br>To list internal numbers of a sub account, provide the account ID of the sub account in the `accountId` path parameter. To list internal numbers of a  master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n\n',
      operationId: 'listInternalNumbers',
    },
  })
  .post('/accounts/:accountId/sip_trunk/internal_numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.addInternalNumbersParams,
    body: AccountsModel.addInternalNumbersBody,
    response: { 201: AccountsModel.addInternalNumbersResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Add internal numbers',
      description:
        'This API allows a master account with SIP Connected Audio plan to assign internal phone numbers (i.e., numbers that are not provided by Zoom but are owned by the organization consuming the API) to a master account or a sub account.<br><br>To add internal numbers to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To add internal numbers to a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n',
      operationId: 'addInternalNumbers',
    },
  })
  .delete('/accounts/:accountId/sip_trunk/internal_numbers/:numberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteInternalNumberParams,
    response: { 204: AccountsModel.deleteInternalNumberResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Delete an internal number',
      description:
        'This API allows a master account with SIP Connected Audio plan to delete a previously assigned internal phone number from a master account or a sub account.<br><br>To delete an internal number from a sub account, provide the account ID of the sub account in the `accountId` path parameter. To delete an internal number from a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n\n',
      operationId: 'deleteInternalNumber',
    },
  })
  .post('/accounts/:accountId/sip_trunk/numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.assignSipTrunkNumbersParams,
    body: AccountsModel.assignSipTrunkNumbersBody,
    response: { 201: AccountsModel.assignSipTrunkNumbersResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Assign numbers',
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to assign internal numbers to a sub account.\n\n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'assignSipTrunkNumbers',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/accounts/:accountId/sip_trunk/numbers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteAllSipNumbersParams,
    response: { 204: AccountsModel.deleteAllSipNumbersResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Delete all numbers',
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to delete all internal numbers assigned to a sub account.\n**Prerequisites:**<br>\n\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteAllSipNumbers',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/accounts/:accountId/sip_trunk/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.assignSIPConfigParams,
    body: AccountsModel.assignSIPConfigBody,
    response: { 204: AccountsModel.assignSIPConfigResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Assign SIP trunk configuration',
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br> Using this API, a master account owner can copy the SIP Connected Audio configurations applied on the master account and enable those configurations on a sub account. The owner can also disable the configuration in the sub account where it was previously enabled. \n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* master account Owner<br>\n**Scopes:** `sip_trunk:master`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'assignSIPConfig',
      security: [{ OAuth: [] }],
    },
  })
  .get('/accounts/:accountId/sip_trunk/trunks', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.listSIPTrunksParams,
    response: { 200: AccountsModel.listSIPTrunksResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'List SIP trunks',
      description:
        'With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers’ IP telephony network, will be connected over this trunk rather than over the PSTN.<br><br>\nUse this API to list all the SIP trunks assigned to a master account or a sub account of the master account. To retrieve SIP trunks assigned to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To retrieve SIP trunks of a master account, provide `me` as the value of the `accountId` path parameter. <br><br> **Scope:** `sip_trunk:read:admin`\n<br><b>Prerequisites:</b><br>\n* The account must either be a master account or a sub account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.',
      operationId: 'listSIPTrunks',
    },
  })
  .post('/accounts/:accountId/sip_trunk/trunks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.assignSIPTrunksParams,
    body: AccountsModel.assignSIPTrunksBody,
    response: { 201: AccountsModel.assignSIPTrunksResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Assign SIP trunks',
      description:
        'With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers’ IP telephony network, will be connected over this trunk rather than over the PSTN.<br><br>Use this API to assign SIP trunk(s) that are available on a master account to a sub account. <br><b>Prerequisites:</b><br>\n* The account making this API request must be a master account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'assignSIPTrunks',
    },
  })
  .delete('/accounts/:accountId/sip_trunk/trunks/:trunkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteSIPTrunkParams,
    response: { 204: AccountsModel.deleteSIPTrunkResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Connected Audio'],
      summary: 'Delete a SIP trunk',
      description:
        'Use this API to remove existing SIP trunk of a sub account.<br>\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a master account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'deleteSIPTrunk',
    },
  })
  .get('/accounts/:accountId/trusted_domains', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accountTrustedDomainParams,
    response: { 200: AccountsModel.accountTrustedDomainResponse200, 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get trusted domains',
      description:
        'Get trusted domains of a sub account. To get the trusted domains of a master account, use `me` as the value for the `accountId` path parameter.\n\n**Prerequisites:**<br>\n* The sub account must be a paid account.<br>\n**Scope:** `account:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'accountTrustedDomain',
    },
  })
  .put('/accounts/:accountId/users/:userId/account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.switchUserAccountParams,
    body: AccountsModel.switchUserAccountBody,
    response: { 204: AccountsModel.switchUserAccountResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Switch a user's account",
      description:
        'Disassociate a user from one Account and move the user to another Account under the same master account. \n\nWith this API, a user under a master account or a sub account can be moved to another sub account within the same master account. To move a user from a master account to a sub account, use `me` as the value for `accountId`. In this scenario, "me" refers to the Account ID of the master account. \n\nTo move a user from one sub account to another sub account, provide the sub account\'s Account ID as the value for `accountId`. \n\n**Prerequisites**:\n* The account should have Pro or a higher plan with master account option enabled.\n* The user whose account needs to be switched should not be an admin or an owner of that account.\n* The user should not have the same [managed domain](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-) as the account owner.\n\n**Scope:** `user:master`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'switchUserAccount',
      security: [{ OAuth: [] }],
    },
  })
