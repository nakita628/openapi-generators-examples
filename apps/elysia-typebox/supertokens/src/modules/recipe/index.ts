import { Elysia, t } from 'elysia'
import {
  FirstFactorsSchema,
  RequiredSecondaryFactorsSchema,
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantIdSchema,
  TenantInputSchema,
  TenantInputV2Schema,
  ThirdPartyProviderConfigSchema,
  UserIdSchema,
} from '../../components/schemas'
import { RecipeModel } from './model'

export const recipe = new Elysia()
  .model({
    FirstFactors: FirstFactorsSchema,
    RequiredSecondaryFactors: RequiredSecondaryFactorsSchema,
    StatusOK: StatusOKSchema,
    TenantConfig: TenantConfigSchema,
    TenantConfigV2: TenantConfigV2Schema,
    TenantId: TenantIdSchema,
    TenantInput: TenantInputSchema,
    TenantInputV2: TenantInputV2Schema,
    ThirdPartyProviderConfig: ThirdPartyProviderConfigSchema,
    UserId: UserIdSchema,
  })
  .post('/recipe/totp/device/import', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.importTotpDeviceHeaders,
    body: RecipeModel.importTotpDeviceBody,
    response: {
      200: RecipeModel.importTotpDeviceResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
      operationId: 'importTotpDevice',
    },
  })
  .put('/recipe/multitenancy/connectionuridomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.createOrUpdateConnectionURIDomainPUTHeaders,
    body: RecipeModel.createOrUpdateConnectionURIDomainPUTBody,
    response: {
      200: RecipeModel.createOrUpdateConnectionURIDomainPUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nIf creating a new connection uri domain, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n',
      operationId: 'createOrUpdateConnectionURIDomainPUT',
    },
  })
  .put('/recipe/multitenancy/connectionuridomain/v2', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.createOrUpdateConnectionURIDomainV2PUTHeaders,
    body: RecipeModel.createOrUpdateConnectionURIDomainV2PUTBody,
    response: {
      200: RecipeModel.createOrUpdateConnectionURIDomainV2PUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update a connection uri domain.\n\nSuperTokens subscription license key is required, if not using the base connection uri domain.\n\nThis request must originate from public app and public tenant on the base\nconnection uri domain.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the connection URI domain (public app, public tenant).\n- `[]` (empty array): No login methods will be enabled for the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the connection URI domain (public app, public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new connection uri domain, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the connection URI domain (public app, public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the connection URI domain (public app, public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing connection uri domain,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: The core config must contain a unique connection to the storage layer, because sharing of database between 2 different connection uri domains is not allowed.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain. In order to update config for the default connectionUriDomain, you must edit the config.yaml or the docker env directly.\n",
      operationId: 'createOrUpdateConnectionURIDomainV2PUT',
    },
  })
  .post('/recipe/multitenancy/connectionuridomain/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.deleteConnectionUriDomainPOSTHeaders,
    body: RecipeModel.deleteConnectionUriDomainPOSTBody,
    response: {
      200: RecipeModel.deleteConnectionUriDomainPOSTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Delete a connection uri domain.\n\nDeletion of base connection uri domain is not allowed.\n\nThe request must originate from base connection uri domain and public app and tenant.\n\nNote: There should be no apps or tenants (other than the public app and public tenant) belonging to the connection uri domain to be able to delete it.\n',
      operationId: 'deleteConnectionUriDomainPOST',
    },
  })
  .get('/recipe/multitenancy/connectionuridomain/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.connectionUriDomainListGETHeaders,
    response: {
      200: RecipeModel.connectionUriDomainListGETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all connection uri domains.\n\nRequest must originate from base connection uri domain and public app and tenant.\n",
      operationId: 'connectionUriDomainListGET',
    },
  })
  .get('/recipe/multitenancy/connectionuridomain/list/v2', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.connectionUriDomainListV2GETHeaders,
    response: {
      200: RecipeModel.connectionUriDomainListV2GETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all connection uri domains.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from base connection uri domain and public app and tenant.\n',
      operationId: 'connectionUriDomainListV2GET',
    },
  })
  .put('/recipe/multitenancy/app', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.createOrUpdateAppPUTHeaders,
    body: RecipeModel.createOrUpdateAppPUTBody,
    response: {
      200: RecipeModel.createOrUpdateAppPUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreate or update an app.\n\nSuperTokens subscription license key is required.\n\nIf creating a new app, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n',
      operationId: 'createOrUpdateAppPUT',
    },
  })
  .put('/recipe/multitenancy/app/v2', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.createOrUpdateAppV2PUTHeaders,
    body: RecipeModel.createOrUpdateAppV2PUTBody,
    response: {
      200: RecipeModel.createOrUpdateAppV2PUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "Create or update an app.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the app (public tenant).\n- `[]` (empty array): No login methods will be enabled for the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the app (public tenant). For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new app, all the login methods will be enabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the app (public tenant).\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the app (public tenant) must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing app,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nNote: the newly created app will use the same connection uri domain from which\nthis request originates and the request must originate from public app and public tenant.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app. In order to update config for the default connectionUriDomain and public app, you must edit the config.yaml or the docker env directly.\n",
      operationId: 'createOrUpdateAppV2PUT',
    },
  })
  .post('/recipe/multitenancy/app/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.deleteAppPOSTHeaders,
    body: RecipeModel.deleteAppPOSTBody,
    response: {
      200: RecipeModel.deleteAppPOSTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Delete an app.\n\nRequest must originate from public app and tenant.\n\nNote: No tenants (other than the public tenant) must belong to the app to be able to delete it.\n',
      operationId: 'deleteAppPOST',
    },
  })
  .get('/recipe/multitenancy/app/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.appListGETHeaders,
    response: {
      200: RecipeModel.appListGETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all apps in a connection uri domain.\n\nRequest must originate from public app and tenant.\n",
      operationId: 'appListGET',
    },
  })
  .get('/recipe/multitenancy/app/list/v2', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RecipeModel.appListV2GETHeaders,
    response: {
      200: RecipeModel.appListV2GETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all apps in a connection uri domain.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public app and tenant.\n',
      operationId: 'appListV2GET',
    },
  })
