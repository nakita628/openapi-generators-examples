import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config', 'POST'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsUserLdapApiV1ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1.config.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsUserLdapApiV1Config<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsUserLdapApiV1ConfigMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .config(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsUserLdapApiV1ConfigConfigID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .config(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsUserLdapApiV1ConfigConfigID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationOptions<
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

export function getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .config(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDMutationOptions<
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

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/test', 'POST'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['test']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
          >['test']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['test']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .config(toValue(params))
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['test']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['test']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['test']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['test']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestMutationOptions<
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

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/copy', 'POST'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
          >['copy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['copy']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .config(toValue(params))
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
        >['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
                >['copy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['copy']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['copy']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyMutationOptions<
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

export function getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/{configID}/{wizardAction}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
        .wizard(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']
                  >
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']
                >
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']
                >
              >['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionMutationOptions<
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

export function getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings', 'POST'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.user_ldap.api.v1.wizard.clearMappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsUserLdapApiV1WizardClearMappings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
