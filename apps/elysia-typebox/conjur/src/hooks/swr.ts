import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthenticatorsKey() {
  return ['authenticators'] as const
}

export function getAuthnKey() {
  return ['authn'] as const
}

export function getAuthnAzureKey() {
  return ['authn-azure'] as const
}

export function getAuthnGcpKey() {
  return ['authn-gcp'] as const
}

export function getAuthnIamKey() {
  return ['authn-iam'] as const
}

export function getAuthnJwtKey() {
  return ['authn-jwt'] as const
}

export function getAuthnK8sKey() {
  return ['authn-k8s'] as const
}

export function getAuthnLdapKey() {
  return ['authn-ldap'] as const
}

export function getAuthnOidcKey() {
  return ['authn-oidc'] as const
}

export function getCaKey() {
  return ['ca'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getHostFactoriesKey() {
  return ['host_factories'] as const
}

export function getHostFactoryTokensKey() {
  return ['host_factory_tokens'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getPublicKeysKey() {
  return ['public_keys'] as const
}

export function getRemoteHealthKey() {
  return ['remote_health'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getWhoamiKey() {
  return ['whoami'] as const
}

export function getAuthenticatorKey() {
  return ['{authenticator}'] as const
}

export function getGetAuthnAccountLoginKey(params: Parameters<typeof client.authn>[0]) {
  return ['authn', '/authn/{account}/login', params] as const
}

export function useGetAuthnAccountLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authn>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnAccountLoginKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authn(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthnAccountLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authn>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnAccountLoginKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authn(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthnK8sServiceIdInjectClientCertKey() {
  return ['authn-k8s', '/authn-k8s/{service_id}/inject_client_cert', 'POST'] as const
}

export function usePostAuthnK8sServiceIdInjectClientCert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-k8s']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnK8sServiceIdInjectClientCertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-k8s'](params).inject_client_cert.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthnLdapServiceIdAccountLoginKey(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
) {
  return ['authn-ldap', '/authn-ldap/{service_id}/{account}/login', params, params2] as const
}

export function useGetAuthnLdapServiceIdAccountLogin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnLdapServiceIdAccountLoginKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['authn-ldap'](params)(params2).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthnLdapServiceIdAccountLogin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnLdapServiceIdAccountLoginKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['authn-ldap'](params)(params2).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthnAccountLoginAuthenticateKey() {
  return ['authn', '/authn/{account}/{login}/authenticate', 'POST'] as const
}

export function usePostAuthnAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  params2: Parameters<ReturnType<typeof client.authn>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnAccountLoginAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .authn(params)(params2)
          .authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnIamServiceIdAccountLoginAuthenticateKey() {
  return ['authn-iam', '/authn-iam/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function usePostAuthnIamServiceIdAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-iam']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-iam']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-iam']>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnIamServiceIdAccountLoginAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-iam']>>
              >['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-iam']>>
              >['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-iam'](params)(params2)(
          params3,
        ).authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnAzureServiceIdAccountLoginAuthenticateKey() {
  return [
    'authn-azure',
    '/authn-azure/{service_id}/{account}/{login}/authenticate',
    'POST',
  ] as const
}

export function usePostAuthnAzureServiceIdAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-azure']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-azure']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-azure']>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['authn-azure']>>
            >['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnAzureServiceIdAccountLoginAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['authn-azure']>>
            >['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-azure']>>
              >['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-azure']>>
              >['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-azure'](params)(params2)(
          params3,
        ).authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnGcpAccountAuthenticateKey() {
  return ['authn-gcp', '/authn-gcp/{account}/authenticate', 'POST'] as const
}

export function usePostAuthnGcpAccountAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnGcpAccountAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-gcp'](params).authenticate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnK8sServiceIdAccountLoginAuthenticateKey() {
  return ['authn-k8s', '/authn-k8s/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function usePostAuthnK8sServiceIdAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-k8s']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-k8s']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnK8sServiceIdAccountLoginAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-k8s']>>
              >['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-k8s']>>
              >['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-k8s'](params)(params2)(
          params3,
        ).authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnLdapServiceIdAccountLoginAuthenticateKey() {
  return ['authn-ldap', '/authn-ldap/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function usePostAuthnLdapServiceIdAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['authn-ldap']>>
            >['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnLdapServiceIdAccountLoginAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['authn-ldap']>>
            >['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-ldap']>>
              >['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-ldap']>>
              >['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-ldap'](params)(params2)(
          params3,
        ).authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnOidcServiceIdAccountAuthenticateKey() {
  return ['authn-oidc', '/authn-oidc/{service_id}/{account}/authenticate', 'POST'] as const
}

export function usePostAuthnOidcServiceIdAccountAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-oidc']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-oidc']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnOidcServiceIdAccountAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-oidc'](params)(params2).authenticate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnJwtServiceIdAccountAuthenticateKey() {
  return ['authn-jwt', '/authn-jwt/{service_id}/{account}/authenticate', 'POST'] as const
}

export function usePostAuthnJwtServiceIdAccountAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnJwtServiceIdAccountAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-jwt'](params)(params2).authenticate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthnJwtServiceIdAccountIdAuthenticateKey() {
  return ['authn-jwt', '/authn-jwt/{service_id}/{account}/{id}/authenticate', 'POST'] as const
}

export function usePostAuthnJwtServiceIdAccountIdAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthnJwtServiceIdAccountIdAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-jwt']>>
              >['authenticate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-jwt']>>
              >['authenticate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['authn-jwt'](params)(params2)(
          params3,
        ).authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAuthnAccountPasswordKey() {
  return ['authn', '/authn/{account}/password', 'PUT'] as const
}

export function usePutAuthnAccountPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authn>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.authn>['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthnAccountPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authn>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.authn>['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authn>['password']['put']>[0]
            options?: Parameters<ReturnType<typeof client.authn>['password']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authn(params).password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAuthnAccountApiKeyKey() {
  return ['authn', '/authn/{account}/api_key', 'PUT'] as const
}

export function usePutAuthnAccountApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthnAccountApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[0]
            options?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authn(params).api_key.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthenticatorAccountKey() {
  return ['{authenticator}', '/{authenticator}/{account}', 'PATCH'] as const
}

export function usePatchAuthenticatorAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthenticatorAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthenticatorServiceIdAccountKey() {
  return ['{authenticator}', '/{authenticator}/{service_id}/{account}', 'PATCH'] as const
}

export function usePatchAuthenticatorServiceIdAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthenticatorServiceIdAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)(params2)(params3).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhoamiKey() {
  return ['whoami', '/whoami'] as const
}

export function useGetWhoami<
  TError = Exclude<Awaited<ReturnType<typeof client.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhoami<
  TError = Exclude<Awaited<ReturnType<typeof client.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthenticatorServiceIdAccountStatusKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
) {
  return [
    '{authenticator}',
    '/{authenticator}/{service_id}/{account}/status',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAuthenticatorServiceIdAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticatorServiceIdAccountStatusKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2)(params3).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticatorServiceIdAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticatorServiceIdAccountStatusKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2)(params3).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthnGcpAccountStatusKey(
  params: Parameters<(typeof client)['authn-gcp']>[0],
) {
  return ['authn-gcp', '/authn-gcp/{account}/status', params] as const
}

export function useGetAuthnGcpAccountStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnGcpAccountStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['authn-gcp'](params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthnGcpAccountStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthnGcpAccountStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['authn-gcp'](params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthenticatorsKey() {
  return ['authenticators', '/authenticators'] as const
}

export function useGetAuthenticators<
  TError = Exclude<Awaited<ReturnType<typeof client.authenticators.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authenticators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthenticatorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authenticators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticators<
  TError = Exclude<Awaited<ReturnType<typeof client.authenticators.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authenticators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthenticatorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authenticators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRemoteHealthRemoteKey(params: Parameters<typeof client.remote_health>[0]) {
  return ['remote_health', '/remote_health/{remote}', params] as const
}

export function useGetRemoteHealthRemote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_health>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.remote_health>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemoteHealthRemoteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remote_health(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRemoteHealthRemote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_health>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.remote_health>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemoteHealthRemoteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remote_health(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInfoKey() {
  return ['info', '/info'] as const
}

export function useGetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecretsAccountKindIdentifierKey(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'secrets',
    '/secrets/{account}/{kind}/{identifier}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetSecretsAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecretsAccountKindIdentifierKey() {
  return ['secrets', '/secrets/{account}/{kind}/{identifier}', 'POST'] as const
}

export function usePostSecretsAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsAccountKindIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .secrets(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsKey(options: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function useGetSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPoliciesAccountPolicyIdentifierKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'PUT'] as const
}

export function usePutPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPoliciesAccountPolicyIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policies(params)
          .policy(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPoliciesAccountPolicyIdentifierKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'POST'] as const
}

export function usePostPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPoliciesAccountPolicyIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.policies>['policy']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policies(params)
          .policy(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPoliciesAccountPolicyIdentifierKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'PATCH'] as const
}

export function usePatchPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPoliciesAccountPolicyIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.policies>['policy']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policies(params)
          .policy(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesAccountKindIdentifierKey(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'roles',
    '/roles/{account}/{kind}/{identifier}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRolesAccountKindIdentifierKey() {
  return ['roles', '/roles/{account}/{kind}/{identifier}', 'POST'] as const
}

export function usePostRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRolesAccountKindIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .roles(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRolesAccountKindIdentifierKey() {
  return ['roles', '/roles/{account}/{kind}/{identifier}', 'DELETE'] as const
}

export function useDeleteRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRolesAccountKindIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .roles(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources', keyArgs] as const
}

export function useGetResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesAccountKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{account}', params, keyArgs] as const
}

export function useGetResourcesAccount<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesAccount<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesAccountKindKey(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{account}/{kind}', params, params2, keyArgs] as const
}

export function useGetResourcesAccountKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKindKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesAccountKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKindKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesAccountKindIdentifierKey(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.resources>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'resources',
    '/resources/{account}/{kind}/{identifier}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetResourcesAccountKindIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.resources>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesAccountKindIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.resources>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAccountKindIdentifierKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHostFactoryTokensKey() {
  return ['host_factory_tokens', '/host_factory_tokens', 'POST'] as const
}

export function usePostHostFactoryTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factory_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.host_factory_tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.host_factory_tokens.post>[0]
      options?: Parameters<typeof client.host_factory_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHostFactoryTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.host_factory_tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.host_factory_tokens.post>[0]
        options?: Parameters<typeof client.host_factory_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.host_factory_tokens.post>[0]
            options?: Parameters<typeof client.host_factory_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.host_factory_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteHostFactoryTokensTokenKey() {
  return ['host_factory_tokens', '/host_factory_tokens/{token}', 'DELETE'] as const
}

export function useDeleteHostFactoryTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.host_factory_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHostFactoryTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .host_factory_tokens(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHostFactoriesHostsKey() {
  return ['host_factories', '/host_factories/hosts', 'POST'] as const
}

export function usePostHostFactoriesHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factories.hosts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.host_factories.hosts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.host_factories.hosts.post>[0]
      options?: Parameters<typeof client.host_factories.hosts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHostFactoriesHostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.host_factories.hosts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.host_factories.hosts.post>[0]
        options?: Parameters<typeof client.host_factories.hosts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.host_factories.hosts.post>[0]
            options?: Parameters<typeof client.host_factories.hosts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.host_factories.hosts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicKeysAccountKindIdentifierKey(
  params: Parameters<typeof client.public_keys>[0],
  params2: Parameters<ReturnType<typeof client.public_keys>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.public_keys>>>[0],
) {
  return [
    'public_keys',
    '/public_keys/{account}/{kind}/{identifier}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetPublicKeysAccountKindIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public_keys>[0],
  params2: Parameters<ReturnType<typeof client.public_keys>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.public_keys>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicKeysAccountKindIdentifierKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .public_keys(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicKeysAccountKindIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public_keys>[0],
  params2: Parameters<ReturnType<typeof client.public_keys>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.public_keys>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicKeysAccountKindIdentifierKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .public_keys(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCaAccountServiceIdSignKey() {
  return ['ca', '/ca/{account}/{service_id}/sign', 'POST'] as const
}

export function usePostCaAccountServiceIdSign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ca>[0],
  params2: Parameters<ReturnType<typeof client.ca>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCaAccountServiceIdSignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ca(params)(params2).sign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
