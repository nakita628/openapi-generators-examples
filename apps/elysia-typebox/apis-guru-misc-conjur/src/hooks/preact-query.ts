import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getAuthenticatorsQueryKey() {
  return ['authenticators', '/authenticators'] as const
}

export function getAuthenticatorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authenticators.get>>['error'], null>,
>(options?: Parameters<typeof client.authenticators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticatorsQueryKey>
  >({
    queryKey: getAuthenticatorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authenticators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthenticators<
  TData = Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authenticators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthenticatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authenticators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthenticatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthenticators<
  TData = Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authenticators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authenticators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthenticatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authenticators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthenticatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthnAzureServiceIdAccountLoginAuthenticateMutationKey() {
  return [
    'authn-azure',
    '/authn-azure/{service_id}/{account}/{login}/authenticate',
    'POST',
  ] as const
}

export function getPostAuthnAzureServiceIdAccountLoginAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-azure']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-azure']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-azure']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-azure']>>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnAzureServiceIdAccountLoginAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-azure'](params)(params2)(
        params3,
      ).authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-azure']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-azure']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-azure']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnAzureServiceIdAccountLoginAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnGcpAccountAuthenticateMutationKey() {
  return ['authn-gcp', '/authn-gcp/{account}/authenticate', 'POST'] as const
}

export function getPostAuthnGcpAccountAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['authn-gcp']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnGcpAccountAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-gcp'](params).authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthnGcpAccountAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['authenticate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnGcpAccountAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthnGcpAccountStatusQueryKey(
  params: Parameters<(typeof client)['authn-gcp']>[0],
) {
  return ['authn-gcp', '/authn-gcp/{account}/status', params] as const
}

export function getAuthnGcpAccountStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthnGcpAccountStatusQueryKey>
  >({
    queryKey: getAuthnGcpAccountStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['authn-gcp'](params).status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthnGcpAccountStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnGcpAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthnGcpAccountStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthnGcpAccountStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-gcp']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['authn-gcp']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnGcpAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['authn-gcp']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthnGcpAccountStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuthnIamServiceIdAccountLoginAuthenticateMutationKey() {
  return ['authn-iam', '/authn-iam/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function getPostAuthnIamServiceIdAccountLoginAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-iam']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-iam']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-iam']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnIamServiceIdAccountLoginAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-iam'](params)(params2)(params3).authenticate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-iam']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-iam']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-iam']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-iam']>>
              >['authenticate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-iam']>>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnIamServiceIdAccountLoginAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnJwtServiceIdAccountAuthenticateMutationKey() {
  return ['authn-jwt', '/authn-jwt/{service_id}/{account}/authenticate', 'POST'] as const
}

export function getPostAuthnJwtServiceIdAccountAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnJwtServiceIdAccountAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-jwt'](params)(params2).authenticate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthnJwtServiceIdAccountAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['authn-jwt']>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnJwtServiceIdAccountAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnJwtServiceIdAccountIdAuthenticateMutationKey() {
  return ['authn-jwt', '/authn-jwt/{service_id}/{account}/{id}/authenticate', 'POST'] as const
}

export function getPostAuthnJwtServiceIdAccountIdAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnJwtServiceIdAccountIdAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-jwt'](params)(params2)(params3).authenticate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-jwt']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-jwt']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-jwt']>>
              >['authenticate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-jwt']>>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnJwtServiceIdAccountIdAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnK8sServiceIdInjectClientCertMutationKey() {
  return ['authn-k8s', '/authn-k8s/{service_id}/inject_client_cert', 'POST'] as const
}

export function getPostAuthnK8sServiceIdInjectClientCertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['authn-k8s']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnK8sServiceIdInjectClientCertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-k8s'](params).inject_client_cert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthnK8sServiceIdInjectClientCert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-k8s']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['authn-k8s']>['inject_client_cert']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnK8sServiceIdInjectClientCertMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnK8sServiceIdAccountLoginAuthenticateMutationKey() {
  return ['authn-k8s', '/authn-k8s/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function getPostAuthnK8sServiceIdAccountLoginAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-k8s']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-k8s']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnK8sServiceIdAccountLoginAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-k8s'](params)(params2)(params3).authenticate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-k8s']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-k8s']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['authn-k8s']>>
              >['authenticate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-k8s']>>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnK8sServiceIdAccountLoginAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthnLdapServiceIdAccountLoginQueryKey(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
) {
  return ['authn-ldap', '/authn-ldap/{service_id}/{account}/login', params, params2] as const
}

export function getAuthnLdapServiceIdAccountLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthnLdapServiceIdAccountLoginQueryKey>
  >({
    queryKey: getAuthnLdapServiceIdAccountLoginQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['authn-ldap'](params)(params2).login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthnLdapServiceIdAccountLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnLdapServiceIdAccountLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthnLdapServiceIdAccountLoginQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthnLdapServiceIdAccountLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnLdapServiceIdAccountLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthnLdapServiceIdAccountLoginQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuthnLdapServiceIdAccountLoginAuthenticateMutationKey() {
  return ['authn-ldap', '/authn-ldap/{service_id}/{account}/{login}/authenticate', 'POST'] as const
}

export function getPostAuthnLdapServiceIdAccountLoginAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnLdapServiceIdAccountLoginAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-ldap'](params)(params2)(
        params3,
      ).authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-ldap']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-ldap']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['authn-ldap']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnLdapServiceIdAccountLoginAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnOidcServiceIdAccountAuthenticateMutationKey() {
  return ['authn-oidc', '/authn-oidc/{service_id}/{account}/authenticate', 'POST'] as const
}

export function getPostAuthnOidcServiceIdAccountAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-oidc']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-oidc']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnOidcServiceIdAccountAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authn-oidc'](params)(params2).authenticate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthnOidcServiceIdAccountAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['authn-oidc']>[0],
  params2: Parameters<ReturnType<(typeof client)['authn-oidc']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['authn-oidc']>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnOidcServiceIdAccountAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAuthnAccountApiKeyMutationKey() {
  return ['authn', '/authn/{account}/api_key', 'PUT'] as const
}

export function getPutAuthnAccountApiKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authn>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[0]
      options?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthnAccountApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authn(params).api_key.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthnAccountApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authn>['api_key']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[0]
          options?: Parameters<ReturnType<typeof client.authn>['api_key']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthnAccountApiKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthnAccountLoginQueryKey(params: Parameters<typeof client.authn>[0]) {
  return ['authn', '/authn/{account}/login', params] as const
}

export function getAuthnAccountLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: Parameters<ReturnType<typeof client.authn>['login']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthnAccountLoginQueryKey>
  >({
    queryKey: getAuthnAccountLoginQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .authn(params)
        .login.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthnAccountLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnAccountLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authn>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthnAccountLoginQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthnAccountLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authn>['login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthnAccountLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authn>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthnAccountLoginQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAuthnAccountPasswordMutationKey() {
  return ['authn', '/authn/{account}/password', 'PUT'] as const
}

export function getPutAuthnAccountPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authn>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authn>['password']['put']>[0]
      options?: Parameters<ReturnType<typeof client.authn>['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthnAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authn(params).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthnAccountPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authn>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authn>['password']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.authn>['password']['put']>[0]
          options?: Parameters<ReturnType<typeof client.authn>['password']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthnAccountPasswordMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthnAccountLoginAuthenticateMutationKey() {
  return ['authn', '/authn/{account}/{login}/authenticate', 'POST'] as const
}

export function getPostAuthnAccountLoginAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authn>[0],
  params2: Parameters<ReturnType<typeof client.authn>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthnAccountLoginAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authn(params)(params2).authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthnAccountLoginAuthenticate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authn>[0],
  params2: Parameters<ReturnType<typeof client.authn>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.authn>>['authenticate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthnAccountLoginAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCaAccountServiceIdSignMutationKey() {
  return ['ca', '/ca/{account}/{service_id}/sign', 'POST'] as const
}

export function getPostCaAccountServiceIdSignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ca>[0], params2: Parameters<ReturnType<typeof client.ca>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCaAccountServiceIdSignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ca(params)(params2).sign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCaAccountServiceIdSign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ca>[0],
  params2: Parameters<ReturnType<typeof client.ca>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.ca>>['sign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCaAccountServiceIdSignMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHostFactoriesHostsMutationKey() {
  return ['host_factories', '/host_factories/hosts', 'POST'] as const
}

export function getPostHostFactoriesHostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factories.hosts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.host_factories.hosts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.host_factories.hosts.post>[0]
      options?: Parameters<typeof client.host_factories.hosts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHostFactoriesHostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.host_factories.hosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHostFactoriesHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factories.hosts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.host_factories.hosts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.host_factories.hosts.post>[0]
          options?: Parameters<typeof client.host_factories.hosts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHostFactoriesHostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHostFactoryTokensMutationKey() {
  return ['host_factory_tokens', '/host_factory_tokens', 'POST'] as const
}

export function getPostHostFactoryTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factory_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.host_factory_tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.host_factory_tokens.post>[0]
      options?: Parameters<typeof client.host_factory_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHostFactoryTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.host_factory_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHostFactoryTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.host_factory_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.host_factory_tokens.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.host_factory_tokens.post>[0]
          options?: Parameters<typeof client.host_factory_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHostFactoryTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHostFactoryTokensTokenMutationKey() {
  return ['host_factory_tokens', '/host_factory_tokens/{token}', 'DELETE'] as const
}

export function getDeleteHostFactoryTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.host_factory_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHostFactoryTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.host_factory_tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHostFactoryTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.host_factory_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.host_factory_tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.host_factory_tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHostFactoryTokensTokenMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPoliciesAccountPolicyIdentifierMutationKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'PUT'] as const
}

export function getPutPoliciesAccountPolicyIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPoliciesAccountPolicyIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).policy(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPoliciesAccountPolicyIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPoliciesAccountPolicyIdentifierMutationKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'POST'] as const
}

export function getPostPoliciesAccountPolicyIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesAccountPolicyIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).policy(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPoliciesAccountPolicyIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPoliciesAccountPolicyIdentifierMutationKey() {
  return ['policies', '/policies/{account}/policy/{identifier}', 'PATCH'] as const
}

export function getPatchPoliciesAccountPolicyIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPoliciesAccountPolicyIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).policy(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPoliciesAccountPolicyIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.policies>['policy']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPoliciesAccountPolicyIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPublicKeysAccountKindIdentifierQueryKey(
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

export function getPublicKeysAccountKindIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicKeysAccountKindIdentifierQueryKey>
  >({
    queryKey: getPublicKeysAccountKindIdentifierQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .public_keys(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicKeysAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicKeysAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicKeysAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicKeysAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicKeysAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.public_keys>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicKeysAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRemoteHealthRemoteQueryKey(params: Parameters<typeof client.remote_health>[0]) {
  return ['remote_health', '/remote_health/{remote}', params] as const
}

export function getRemoteHealthRemoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_health>[0],
  options?: Parameters<ReturnType<typeof client.remote_health>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRemoteHealthRemoteQueryKey>
  >({
    queryKey: getRemoteHealthRemoteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .remote_health(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRemoteHealthRemote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_health>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemoteHealthRemoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remote_health>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRemoteHealthRemoteQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRemoteHealthRemote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_health>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remote_health>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemoteHealthRemoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remote_health>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRemoteHealthRemoteQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesQueryKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources', keyArgs] as const
}

export function getResourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesQueryKey>
  >({
    queryKey: getResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesAccountQueryKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{account}', params, keyArgs] as const
}

export function getResourcesAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesAccountQueryKey>
  >({
    queryKey: getResourcesAccountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesAccountQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesAccountQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesAccountKindQueryKey(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{account}/{kind}', params, params2, keyArgs] as const
}

export function getResourcesAccountKindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesAccountKindQueryKey>
  >({
    queryKey: getResourcesAccountKindQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesAccountKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesAccountKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesAccountKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  params2: Parameters<ReturnType<typeof client.resources>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.resources>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.resources>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesAccountKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesAccountKindIdentifierQueryKey(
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

export function getResourcesAccountKindIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesAccountKindIdentifierQueryKey>
  >({
    queryKey: getResourcesAccountKindIdentifierQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.resources>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRolesAccountKindIdentifierQueryKey(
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

export function getRolesAccountKindIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRolesAccountKindIdentifierQueryKey>
  >({
    queryKey: getRolesAccountKindIdentifierQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRolesAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRolesAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRolesAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRolesAccountKindIdentifierMutationKey() {
  return ['roles', '/roles/{account}/{kind}/{identifier}', 'POST'] as const
}

export function getPostRolesAccountKindIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesAccountKindIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params)(params2)(params3).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesAccountKindIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRolesAccountKindIdentifierMutationKey() {
  return ['roles', '/roles/{account}/{kind}/{identifier}', 'DELETE'] as const
}

export function getDeleteRolesAccountKindIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesAccountKindIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.roles>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.roles>>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesAccountKindIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsQueryKey(options: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function getSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options: Parameters<typeof client.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSecretsAccountKindIdentifierQueryKey(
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

export function getSecretsAccountKindIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsAccountKindIdentifierQueryKey>
  >({
    queryKey: getSecretsAccountKindIdentifierQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secrets(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSecretsAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecretsAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecretsAccountKindIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsAccountKindIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecretsAccountKindIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSecretsAccountKindIdentifierMutationKey() {
  return ['secrets', '/secrets/{account}/{kind}/{identifier}', 'POST'] as const
}

export function getPostSecretsAccountKindIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsAccountKindIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params)(params2)(params3).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretsAccountKindIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets>[0],
  params2: Parameters<ReturnType<typeof client.secrets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.secrets>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.secrets>>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsAccountKindIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhoamiQueryKey() {
  return ['whoami', '/whoami'] as const
}

export function getWhoamiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whoami.get>>['error'], null>,
>(options?: Parameters<typeof client.whoami.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWhoamiQueryKey>
  >({
    queryKey: getWhoamiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAuthenticatorAccountMutationKey() {
  return ['{authenticator}', '/{authenticator}/{account}', 'PATCH'] as const
}

export function getPatchAuthenticatorAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthenticatorAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthenticatorAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthenticatorAccountMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthenticatorServiceIdAccountMutationKey() {
  return ['{authenticator}', '/{authenticator}/{service_id}/{account}', 'PATCH'] as const
}

export function getPatchAuthenticatorServiceIdAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthenticatorServiceIdAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2)(params3).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthenticatorServiceIdAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthenticatorServiceIdAccountMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticatorServiceIdAccountStatusQueryKey(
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

export function getAuthenticatorServiceIdAccountStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticatorServiceIdAccountStatusQueryKey>
  >({
    queryKey: getAuthenticatorServiceIdAccountStatusQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)(params3).status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthenticatorServiceIdAccountStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthenticatorServiceIdAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthenticatorServiceIdAccountStatusQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthenticatorServiceIdAccountStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthenticatorServiceIdAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthenticatorServiceIdAccountStatusQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
