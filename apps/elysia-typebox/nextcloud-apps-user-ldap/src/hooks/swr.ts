import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config', 'POST'] as const
}

export function usePostOcsV2PhpAppsUserLdapApiV1Config<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsUserLdapApiV1ConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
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
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1.config.post(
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

export function getGetOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}', params, keyArgs] as const
}

export function useGetOcsV2PhpAppsUserLdapApiV1ConfigConfigID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUserLdapApiV1ConfigConfigID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}', 'DELETE'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/test', 'POST'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['test']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/config/{configID}/copy', 'POST'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['copy']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['config']
              >['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .config(params)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/{configID}/{wizardAction}',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_ldap.api.v1
          .wizard(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsKey() {
  return ['ocs', '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsUserLdapApiV1WizardClearMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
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
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_ldap']['api']['v1']['wizard']['clearMappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.user_ldap.api.v1.wizard.clearMappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
