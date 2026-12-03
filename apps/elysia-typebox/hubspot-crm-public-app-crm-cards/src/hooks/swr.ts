import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmExtensionsCardsDev202609SampleResponseKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/sample-response'] as const
}

export function useGetCrmExtensionsCardsDev202609SampleResponse<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609SampleResponseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions['cards-dev']['2026-09']['sample-response'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCardsDev202609SampleResponse<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609SampleResponseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions['cards-dev']['2026-09']['sample-response'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmExtensionsCardsDev202609AppIdKey(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
) {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}', params] as const
}

export function useGetCrmExtensionsCardsDev202609AppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609AppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCardsDev202609AppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609AppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmExtensionsCardsDev202609AppIdKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}', 'POST'] as const
}

export function usePostCrmExtensionsCardsDev202609AppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCardsDev202609AppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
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
              ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmExtensionsCardsDev202609AppIdViewsMigrateKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/views/migrate', 'POST'] as const
}

export function usePostCrmExtensionsCardsDev202609AppIdViewsMigrate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions)['cards-dev']['2026-09']
        >['views']['migrate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions)['cards-dev']['2026-09']
            >['views']['migrate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']
          >['views']['migrate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']
          >['views']['migrate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCardsDev202609AppIdViewsMigrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions)['cards-dev']['2026-09']
            >['views']['migrate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']
          >['views']['migrate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']
          >['views']['migrate']['post']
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
                (typeof client.crm.extensions)['cards-dev']['2026-09']
              >['views']['migrate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions)['cards-dev']['2026-09']
              >['views']['migrate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)
          .views.migrate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmExtensionsCardsDev202609AppIdCardIdKey(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0],
) {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}', params, params2] as const
}

export function useGetCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609AppIdCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCardsDev202609AppIdCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmExtensionsCardsDev202609AppIdCardIdKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}', 'DELETE'] as const
}

export function useDeleteCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmExtensionsCardsDev202609AppIdCardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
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
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmExtensionsCardsDev202609AppIdCardIdKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}', 'PATCH'] as const
}

export function usePatchCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmExtensionsCardsDev202609AppIdCardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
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
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
