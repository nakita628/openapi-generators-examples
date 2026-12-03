import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getStatusPhpKey() {
  return ['status.php'] as const
}

export function getGetOcsV2PhpCoreGetapppasswordKey() {
  return ['ocs', '/ocs/v2.php/core/getapppassword'] as const
}

export function useGetOcsV2PhpCoreGetapppassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreGetapppasswordKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.getapppassword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCoreGetapppassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreGetapppasswordKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.getapppassword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpCoreApppasswordKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword', 'DELETE'] as const
}

export function useDeleteOcsV2PhpCoreApppassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpCoreApppasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].core.apppassword.delete(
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

export function getPostOcsV2PhpCoreApppasswordRotateKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword/rotate', 'POST'] as const
}

export function usePostOcsV2PhpCoreApppasswordRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCoreApppasswordRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']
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
              (typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].core.apppassword.rotate.post(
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

export function getPutOcsV2PhpCoreApppasswordConfirmKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword/confirm', 'PUT'] as const
}

export function usePutOcsV2PhpCoreApppasswordConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpCoreApppasswordConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']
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
              (typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].core.apppassword.confirm.put(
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

export function getGetOcsV2PhpCoreGetapppasswordOnetimeKey() {
  return ['ocs', '/ocs/v2.php/core/getapppassword-onetime'] as const
}

export function useGetOcsV2PhpCoreGetapppasswordOnetime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreGetapppasswordOnetimeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].core['getapppassword-onetime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCoreGetapppasswordOnetime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreGetapppasswordOnetimeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].core['getapppassword-onetime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCoreAutocompleteGetKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/autocomplete/get', keyArgs] as const
}

export function useGetOcsV2PhpCoreAutocompleteGet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreAutocompleteGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.autocomplete.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCoreAutocompleteGet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreAutocompleteGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.autocomplete.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
) {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', params] as const
}

export function useGetOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey() {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', 'PUT'] as const
}

export function usePutOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey() {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', 'POST'] as const
}

export function usePostOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpCollaborationResourcesCollectionsSearchFilterKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/search/{filter}', params] as const
}

export function useGetOcsV2PhpCollaborationResourcesCollectionsSearchFilter<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesCollectionsSearchFilterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources.collections
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCollaborationResourcesCollectionsSearchFilter<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesCollectionsSearchFilterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources.collections
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCollaborationResourcesResourceTypeResourceIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpCollaborationResourcesResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesResourceTypeResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration
          .resources(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCollaborationResourcesResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCollaborationResourcesResourceTypeResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].collaboration
          .resources(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/{baseResourceType}/{baseResourceId}',
    'POST',
  ] as const
}

export function usePostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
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
            ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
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
            ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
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
                ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].collaboration
          .resources(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpHovercardV1UserIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
) {
  return ['ocs', '/ocs/v2.php/hovercard/v1/{userId}', params] as const
}

export function useGetOcsV2PhpHovercardV1UserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpHovercardV1UserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].hovercard.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpHovercardV1UserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpHovercardV1UserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].hovercard.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCoreNavigationAppsKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/apps', keyArgs] as const
}

export function useGetOcsV2PhpCoreNavigationApps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreNavigationAppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.navigation.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCoreNavigationApps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreNavigationAppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].core.navigation.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCoreNavigationSettingsKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/settings', keyArgs] as const
}

export function useGetOcsV2PhpCoreNavigationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreNavigationSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].core.navigation.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCoreNavigationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCoreNavigationSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].core.navigation.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpCloudCapabilitiesKey() {
  return ['ocs', '/ocs/v2.php/cloud/capabilities'] as const
}

export function useGetOcsV2PhpCloudCapabilities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCloudCapabilitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].cloud.capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpCloudCapabilities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpCloudCapabilitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].cloud.capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpProfileTargetUserIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
) {
  return ['ocs', '/ocs/v2.php/profile/{targetUserId}', params] as const
}

export function useGetOcsV2PhpProfileTargetUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpProfileTargetUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].profile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpProfileTargetUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpProfileTargetUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].profile(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpProfileTargetUserIdKey() {
  return ['ocs', '/ocs/v2.php/profile/{targetUserId}', 'PUT'] as const
}

export function usePutOcsV2PhpProfileTargetUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpProfileTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[0]
            options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php']
          .profile(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpReferencesExtractKey() {
  return ['ocs', '/ocs/v2.php/references/extract', 'POST'] as const
}

export function usePostOcsV2PhpReferencesExtract<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpReferencesExtractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].references.extract.post(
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

export function getPostOcsV2PhpReferencesExtractPublicKey() {
  return ['ocs', '/ocs/v2.php/references/extractPublic', 'POST'] as const
}

export function usePostOcsV2PhpReferencesExtractPublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpReferencesExtractPublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[1]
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
              (typeof client.ocs)['v2.php']['references']['extractPublic']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['references']['extractPublic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].references.extractPublic.post(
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

export function getGetOcsV2PhpReferencesResolveKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolve', keyArgs] as const
}

export function useGetOcsV2PhpReferencesResolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesResolveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].references.resolve.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpReferencesResolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesResolveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].references.resolve.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpReferencesResolveKey() {
  return ['ocs', '/ocs/v2.php/references/resolve', 'POST'] as const
}

export function usePostOcsV2PhpReferencesResolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpReferencesResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].references.resolve.post(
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

export function getGetOcsV2PhpReferencesResolvePublicKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolvePublic', keyArgs] as const
}

export function useGetOcsV2PhpReferencesResolvePublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesResolvePublicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].references.resolvePublic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpReferencesResolvePublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesResolvePublicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].references.resolvePublic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpReferencesResolvePublicKey() {
  return ['ocs', '/ocs/v2.php/references/resolvePublic', 'POST'] as const
}

export function usePostOcsV2PhpReferencesResolvePublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpReferencesResolvePublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[1]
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
              (typeof client.ocs)['v2.php']['references']['resolvePublic']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['references']['resolvePublic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].references.resolvePublic.post(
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

export function getGetOcsV2PhpReferencesProvidersKey() {
  return ['ocs', '/ocs/v2.php/references/providers'] as const
}

export function useGetOcsV2PhpReferencesProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].references.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpReferencesProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpReferencesProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].references.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpReferencesProviderProviderIdKey() {
  return ['ocs', '/ocs/v2.php/references/provider/{providerId}', 'PUT'] as const
}

export function usePutOcsV2PhpReferencesProviderProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['references']['provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpReferencesProviderProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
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
              ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].references
          .provider(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasktypesKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasktypes'] as const
}

export function useGetOcsV2PhpTaskprocessingTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingScheduleKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/schedule', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.schedule.post(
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

export function getGetOcsV2PhpTaskprocessingTaskIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/task/{id}', params] as const
}

export function useGetOcsV2PhpTaskprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpTaskprocessingTaskIdKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/task/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpTaskprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpTaskprocessingTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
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
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .task(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksAppAppIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/app/{appId}', params, keyArgs] as const
}

export function useGetOcsV2PhpTaskprocessingTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks', keyArgs] as const
}

export function useGetOcsV2PhpTaskprocessingTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksTaskIdFileFileIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks/{taskId}/file/{fileId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpTaskprocessingTasksTaskIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksTaskIdFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksTaskIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksTaskIdFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksTaskIdCancelKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/{taskId}/cancel', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksTaskIdQueuePositionKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position', params] as const
}

export function useGetOcsV2PhpTaskprocessingTasksTaskIdQueuePosition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
            >['queue_position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksTaskIdQueuePositionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
            >['queue_position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(params)
          .queue_position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksTaskIdQueuePosition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
            >['queue_position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksTaskIdQueuePositionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
            >['queue_position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(params)
          .queue_position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTeamsTeamIdResourcesKey(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
) {
  return ['ocs', '/ocs/v2.php/teams/{teamId}/resources', params] as const
}

export function useGetOcsV2PhpTeamsTeamIdResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTeamsTeamIdResourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php']
          .teams(params)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTeamsTeamIdResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTeamsTeamIdResourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php']
          .teams(params)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTeamsResourcesProviderIdResourceIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
) {
  return ['ocs', '/ocs/v2.php/teams/resources/{providerId}/{resourceId}', params, params2] as const
}

export function useGetOcsV2PhpTeamsResourcesProviderIdResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTeamsResourcesProviderIdResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].teams
          .resources(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTeamsResourcesProviderIdResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTeamsResourcesProviderIdResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].teams
          .resources(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTextprocessingTasktypesKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/tasktypes'] as const
}

export function useGetOcsV2PhpTextprocessingTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].textprocessing.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTextprocessingTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].textprocessing.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTextprocessingScheduleKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/schedule', 'POST'] as const
}

export function usePostOcsV2PhpTextprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTextprocessingScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].textprocessing.schedule.post(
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

export function getGetOcsV2PhpTextprocessingTaskIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/textprocessing/task/{id}', params] as const
}

export function useGetOcsV2PhpTextprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].textprocessing
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTextprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].textprocessing
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpTextprocessingTaskIdKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/task/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpTextprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpTextprocessingTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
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
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].textprocessing
          .task(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTextprocessingTasksAppAppIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/textprocessing/tasks/app/{appId}', params, keyArgs] as const
}

export function useGetOcsV2PhpTextprocessingTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].textprocessing.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTextprocessingTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTextprocessingTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].textprocessing.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpText2imageIsAvailableKey() {
  return ['ocs', '/ocs/v2.php/text2image/is_available'] as const
}

export function useGetOcsV2PhpText2imageIsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageIsAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].text2image.is_available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpText2imageIsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageIsAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].text2image.is_available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpText2imageScheduleKey() {
  return ['ocs', '/ocs/v2.php/text2image/schedule', 'POST'] as const
}

export function usePostOcsV2PhpText2imageSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpText2imageScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].text2image.schedule.post(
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

export function getGetOcsV2PhpText2imageTaskIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}', params] as const
}

export function useGetOcsV2PhpText2imageTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpText2imageTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpText2imageTaskIdKey() {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpText2imageTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpText2imageTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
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
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpText2imageTaskIdImageIndexKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0],
) {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}/image/{index}', params, params2] as const
}

export function useGetOcsV2PhpText2imageTaskIdImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTaskIdImageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(params)
          .image(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpText2imageTaskIdImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTaskIdImageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(params)
          .image(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpText2imageTasksAppAppIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/text2image/tasks/app/{appId}', params, keyArgs] as const
}

export function useGetOcsV2PhpText2imageTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpText2imageTasksAppAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpText2imageTasksAppAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].text2image.tasks
          .app(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTranslationLanguagesKey() {
  return ['ocs', '/ocs/v2.php/translation/languages'] as const
}

export function useGetOcsV2PhpTranslationLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTranslationLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].translation.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTranslationLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTranslationLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].translation.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTranslationTranslateKey() {
  return ['ocs', '/ocs/v2.php/translation/translate', 'POST'] as const
}

export function usePostOcsV2PhpTranslationTranslate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTranslationTranslateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['translation']['translate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].translation.translate.post(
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

export function getGetOcsV2PhpSearchProvidersKey(
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/search/providers', keyArgs] as const
}

export function useGetOcsV2PhpSearchProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSearchProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].search.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpSearchProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSearchProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].search.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpSearchProvidersProviderIdSearchKey(
  params: Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/search/providers/{providerId}/search', params, keyArgs] as const
}

export function useGetOcsV2PhpSearchProvidersProviderIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSearchProvidersProviderIdSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].search
          .providers(params)
          .search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpSearchProvidersProviderIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSearchProvidersProviderIdSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].search
          .providers(params)
          .search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAvatarUserIdSizeDarkKey(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/avatar/{userId}/{size}/dark', params, params2, keyArgs] as const
}

export function useGetIndexPhpAvatarUserIdSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarUserIdSizeDarkKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php']
          .avatar(params)(params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAvatarUserIdSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarUserIdSizeDarkKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php']
          .avatar(params)(params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAvatarUserIdSizeKey(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/avatar/{userId}/{size}', params, params2, keyArgs] as const
}

export function useGetIndexPhpAvatarUserIdSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarUserIdSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAvatarUserIdSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarUserIdSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpCsrftokenKey() {
  return ['index.php', '/index.php/csrftoken'] as const
}

export function useGetIndexPhpCsrftoken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexPhpCsrftokenKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].csrftoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpCsrftoken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexPhpCsrftokenKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].csrftoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexPhpLoginV2PollKey() {
  return ['index.php', '/index.php/login/v2/poll', 'POST'] as const
}

export function usePostIndexPhpLoginV2Poll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpLoginV2PollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].login.v2.poll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexPhpLoginV2Key() {
  return ['index.php', '/index.php/login/v2', 'POST'] as const
}

export function usePostIndexPhpLoginV2<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpLoginV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].login.v2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexPhpAvatarGuestGuestNameSizeKey(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/avatar/guest/{guestName}/{size}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIndexPhpAvatarGuestGuestNameSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarGuestGuestNameSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar
          .guest(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAvatarGuestGuestNameSize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarGuestGuestNameSizeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar
          .guest(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAvatarGuestGuestNameSizeDarkKey(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
) {
  return ['index.php', '/index.php/avatar/guest/{guestName}/{size}/dark', params, params2] as const
}

export function useGetIndexPhpAvatarGuestGuestNameSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarGuestGuestNameSizeDarkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar
          .guest(params)(params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAvatarGuestGuestNameSizeDark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAvatarGuestGuestNameSizeDarkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].avatar
          .guest(params)(params2)
          .dark.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexPhpLoginConfirmKey() {
  return ['index.php', '/index.php/login/confirm', 'POST'] as const
}

export function usePostIndexPhpLoginConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpLoginConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].login.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexPhpOcmProviderKey() {
  return ['index.php', '/index.php/ocm-provider'] as const
}

export function useGetIndexPhpOcmProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpOcmProviderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php']['ocm-provider'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpOcmProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpOcmProviderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php']['ocm-provider'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpCorePreviewPngKey(
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview.png', keyArgs] as const
}

export function useGetIndexPhpCorePreviewPng<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCorePreviewPngKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core['preview.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpCorePreviewPng<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCorePreviewPngKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core['preview.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpCorePreviewKey(
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview', keyArgs] as const
}

export function useGetIndexPhpCorePreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCorePreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpCorePreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCorePreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpCoreMimeiconKey(
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/mimeicon', keyArgs] as const
}

export function useGetIndexPhpCoreMimeicon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCoreMimeiconKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.mimeicon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpCoreMimeicon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCoreMimeiconKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.mimeicon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpCoreReferencesPreviewReferenceIdKey(
  params: Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
) {
  return ['index.php', '/index.php/core/references/preview/{referenceId}', params] as const
}

export function useGetIndexPhpCoreReferencesPreviewReferenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCoreReferencesPreviewReferenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.references
          .preview(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpCoreReferencesPreviewReferenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpCoreReferencesPreviewReferenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].core.references
          .preview(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexPhpCoreWipeCheckKey() {
  return ['index.php', '/index.php/core/wipe/check', 'POST'] as const
}

export function usePostIndexPhpCoreWipeCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpCoreWipeCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].core.wipe.check.post(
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

export function getPostIndexPhpCoreWipeSuccessKey() {
  return ['index.php', '/index.php/core/wipe/success', 'POST'] as const
}

export function usePostIndexPhpCoreWipeSuccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpCoreWipeSuccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].core.wipe.success.post(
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

export function getGetStatusPhpKey() {
  return ['status.php', '/status.php'] as const
}

export function useGetStatusPhp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['status.php']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['status.php']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['status.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusPhpKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['status.php']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['status.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatusPhp<
  TError = Exclude<Awaited<ReturnType<(typeof client)['status.php']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['status.php']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['status.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusPhpKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['status.php']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['status.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksConsumerTasktypesKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes'] as const
}

export function useGetOcsV2PhpTaskprocessingTasksConsumerTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksConsumerTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_consumer.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksConsumerTasktypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksConsumerTasktypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_consumer.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksConsumerScheduleKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/schedule', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksConsumerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksConsumerScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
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
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].taskprocessing.tasks_consumer.schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksConsumerTaskIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}', params] as const
}

export function useGetOcsV2PhpTaskprocessingTasksConsumerTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksConsumerTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksConsumerTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksConsumerTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
          .task(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpTaskprocessingTasksConsumerTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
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
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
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
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
          .task(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file/{fileId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          .file(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['file']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['file']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['file']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['file']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['file']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['file']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['file']['post']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['file']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          .file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/progress', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['progress']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['progress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['progress']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['progress']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['progress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['progress']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['progress']['post']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['progress']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['progress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          .progress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/result', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['result']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['result']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['result']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['result']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['result']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['result']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['result']['post']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['result']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['result']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          .result.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultKey() {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/stream-result',
    'POST',
  ] as const
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['stream-result']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['stream-result']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['stream-result']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['stream-result']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
            >['stream-result']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['stream-result']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['stream-result']['post']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['stream-result']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['stream-result']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(params)
          ['stream-result'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/{taskId}/cancel', 'POST'] as const
}

export function usePostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
          >['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
          >['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
          >['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
          >['cancel']['post']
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
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
              >['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
          .tasks(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksProviderNextKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next', keyArgs] as const
}

export function useGetOcsV2PhpTaskprocessingTasksProviderNext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderNextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_provider.next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksProviderNext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderNextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_provider.next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingTasksProviderNextBatchKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next_batch', keyArgs] as const
}

export function useGetOcsV2PhpTaskprocessingTasksProviderNextBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderNextBatchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_provider.next_batch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingTasksProviderNextBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingTasksProviderNextBatchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.tasks_provider.next_batch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTaskprocessingQueueStatsKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/queue_stats', keyArgs] as const
}

export function useGetOcsV2PhpTaskprocessingQueueStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingQueueStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.queue_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTaskprocessingQueueStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTaskprocessingQueueStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].taskprocessing.queue_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpTwofactorStateKey(
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/twofactor/state', keyArgs] as const
}

export function useGetOcsV2PhpTwofactorState<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTwofactorStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].twofactor.state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpTwofactorState<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpTwofactorStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].twofactor.state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpTwofactorEnableKey() {
  return ['ocs', '/ocs/v2.php/twofactor/enable', 'POST'] as const
}

export function usePostOcsV2PhpTwofactorEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTwofactorEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].twofactor.enable.post(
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

export function getPostOcsV2PhpTwofactorDisableKey() {
  return ['ocs', '/ocs/v2.php/twofactor/disable', 'POST'] as const
}

export function usePostOcsV2PhpTwofactorDisable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpTwofactorDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].twofactor.disable.post(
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
