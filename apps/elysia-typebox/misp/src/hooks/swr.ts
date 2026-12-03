import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAnalystDataKey() {
  return ['analystData'] as const
}

export function getAttributesKey() {
  return ['attributes'] as const
}

export function getAuthKeysKey() {
  return ['auth_keys'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getEventReportsKey() {
  return ['eventReports'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getGalaxiesKey() {
  return ['galaxies'] as const
}

export function getGalaxyClustersKey() {
  return ['galaxy_clusters'] as const
}

export function getNoticelistsKey() {
  return ['noticelists'] as const
}

export function getObjectsKey() {
  return ['objects'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getServersKey() {
  return ['servers'] as const
}

export function getSharingGroupBlueprintsKey() {
  return ['sharing_group_blueprints'] as const
}

export function getSharingGroupsKey() {
  return ['sharing_groups'] as const
}

export function getSightingsKey() {
  return ['sightings'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTaxonomiesKey() {
  return ['taxonomies'] as const
}

export function getUserSettingsKey() {
  return ['user_settings'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWarninglistsKey() {
  return ['warninglists'] as const
}

export function getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeKey() {
  return [
    'analystData',
    '/analystData/add/{analystType}/{analystObjectUUID}/{analystObjectType}',
    'POST',
  ] as const
}

export function usePostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.add>[0],
  params2: Parameters<ReturnType<typeof client.analystData.add>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analystData.add>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.analystData
          .add(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnalystDataEditAnalystTypeAnalystDataIDKey() {
  return ['analystData', '/analystData/edit/{analystType}/{analystDataID}', 'POST'] as const
}

export function usePostAnalystDataEditAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.edit>[0],
  params2: Parameters<ReturnType<typeof client.analystData.edit>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalystDataEditAnalystTypeAnalystDataIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analystData
          .edit(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDKey() {
  return ['analystData', '/analystData/delete/{analystType}/{analystDataID}', 'DELETE'] as const
}

export function useDeleteAnalystDataDeleteAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.delete>[0],
  params2: Parameters<ReturnType<typeof client.analystData.delete>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.analystData.delete>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.analystData
          .delete(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalystDataIndexAnalystTypeKey(
  params: Parameters<typeof client.analystData.index>[0],
) {
  return ['analystData', '/analystData/index/{analystType}', params] as const
}

export function useGetAnalystDataIndexAnalystType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analystData.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalystDataIndexAnalystTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analystData.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalystDataIndexAnalystType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analystData.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalystDataIndexAnalystTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analystData.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalystDataViewAnalystTypeAnalystDataIDKey(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
) {
  return [
    'analystData',
    '/analystData/view/{analystType}/{analystDataID}',
    params,
    params2,
  ] as const
}

export function useGetAnalystDataViewAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.analystData.view>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalystDataViewAnalystTypeAnalystDataIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analystData.view(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalystDataViewAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.analystData.view>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalystDataViewAnalystTypeAnalystDataIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analystData.view(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnalystDataIndexMinimalKey() {
  return ['analystData', '/analystData/indexMinimal', 'POST'] as const
}

export function usePostAnalystDataIndexMinimal<
  TError = Exclude<Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analystData.indexMinimal.post>[0]
      options?: Parameters<typeof client.analystData.indexMinimal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalystDataIndexMinimalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analystData.indexMinimal.post>[0]
        options?: Parameters<typeof client.analystData.indexMinimal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analystData.indexMinimal.post>[0]
            options?: Parameters<typeof client.analystData.indexMinimal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.analystData.indexMinimal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttributesRestSearchKey() {
  return ['attributes', '/attributes/restSearch', 'POST'] as const
}

export function usePostAttributesRestSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.restSearch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.attributes.restSearch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.attributes.restSearch.post>[0]
      options?: Parameters<typeof client.attributes.restSearch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributesRestSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.attributes.restSearch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.attributes.restSearch.post>[0]
        options?: Parameters<typeof client.attributes.restSearch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.attributes.restSearch.post>[0]
            options?: Parameters<typeof client.attributes.restSearch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.restSearch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttributesAddEventIdKey() {
  return ['attributes', '/attributes/add/{eventId}', 'POST'] as const
}

export function usePostAttributesAddEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributesAddEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.attributes.add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.attributes.add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAttributesEditAttributeIdKey() {
  return ['attributes', '/attributes/edit/{attributeId}', 'PUT'] as const
}

export function usePutAttributesEditAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAttributesEditAttributeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.attributes.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.attributes.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAttributesDeleteAttributeIdKey() {
  return ['attributes', '/attributes/delete/{attributeId}', 'DELETE'] as const
}

export function useDeleteAttributesDeleteAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAttributesDeleteAttributeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.delete(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttributesRestoreAttributeIdKey() {
  return ['attributes', '/attributes/restore/{attributeId}', 'POST'] as const
}

export function usePostAttributesRestoreAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.restore>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributesRestoreAttributeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.restore(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttributesRemoveTagAttributeIdTagIdKey() {
  return ['attributes', '/attributes/removeTag/{attributeId}/{tagId}', 'POST'] as const
}

export function usePostAttributesRemoveTagAttributeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.attributes.removeTag>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributesRemoveTagAttributeIdTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes
          .removeTag(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttributesKey() {
  return ['attributes', '/attributes'] as const
}

export function useGetAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAttributesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAttributesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributesViewAttributeIdKey(
  params: Parameters<typeof client.attributes.view>[0],
) {
  return ['attributes', '/attributes/view/{attributeId}', params] as const
}

export function useGetAttributesViewAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attributes.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesViewAttributeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributesViewAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attributes.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesViewAttributeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributesGetAttributeByB64ValueBase64ValueKey(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
) {
  return ['attributes', '/attributes/getAttributeByB64Value/{base64Value}', params] as const
}

export function useGetAttributesGetAttributeByB64ValueBase64Value<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesGetAttributeByB64ValueBase64ValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes
          .getAttributeByB64Value(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributesGetAttributeByB64ValueBase64Value<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesGetAttributeByB64ValueBase64ValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes
          .getAttributeByB64Value(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributesAttributeStatisticsContextPercentageKey(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
) {
  return [
    'attributes',
    '/attributes/attributeStatistics/{context}/{percentage}',
    params,
    params2,
  ] as const
}

export function useGetAttributesAttributeStatisticsContextPercentage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesAttributeStatisticsContextPercentageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes
          .attributeStatistics(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributesAttributeStatisticsContextPercentage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesAttributeStatisticsContextPercentageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes
          .attributeStatistics(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributesDescribeTypesKey() {
  return ['attributes', '/attributes/describeTypes'] as const
}

export function useGetAttributesDescribeTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.describeTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attributes.describeTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesDescribeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.describeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributesDescribeTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.describeTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attributes.describeTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributesDescribeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attributes.describeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAttributesEnrichAttributeIdKey() {
  return ['attributes', '/attributes/enrich/{attributeId}', 'POST'] as const
}

export function usePostAttributesEnrichAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.enrich>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributesEnrichAttributeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[0]
        options?: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[0]
            options?: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attributes.enrich(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsAddKey() {
  return ['collections', '/collections/add', 'POST'] as const
}

export function usePostCollectionsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collections.add.post>[0]
      options?: Parameters<typeof client.collections.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.collections.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collections.add.post>[0]
        options?: Parameters<typeof client.collections.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collections.add.post>[0]
            options?: Parameters<typeof client.collections.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsEditCollectionIdKey() {
  return ['collections', '/collections/edit/{collectionId}', 'POST'] as const
}

export function usePostCollectionsEditCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsEditCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.collections.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections.edit(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCollectionsDeleteCollectionIdKey() {
  return ['collections', '/collections/delete/{collectionId}', 'DELETE'] as const
}

export function useDeleteCollectionsDeleteCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCollectionsDeleteCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsViewCollectionIdKey(
  params: Parameters<typeof client.collections.view>[0],
) {
  return ['collections', '/collections/view/{collectionId}', params] as const
}

export function useGetCollectionsViewCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsViewCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsViewCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsViewCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollectionsIndexFilterKey() {
  return ['collections', '/collections/index/{filter}', 'POST'] as const
}

export function usePostCollectionsIndexFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.index>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections.index>['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections.index>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsIndexFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections.index>['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections.index>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.collections.index>['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections.index>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections.index(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventReportsViewEventReportIdKey(
  params: Parameters<typeof client.eventReports.view>[0],
) {
  return ['eventReports', '/eventReports/view/{eventReportId}', params] as const
}

export function useGetEventReportsViewEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eventReports.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventReportsViewEventReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventReports.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventReportsViewEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eventReports.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventReportsViewEventReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventReports.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventReportsAddEventIdKey() {
  return ['eventReports', '/eventReports/add/{eventId}', 'POST'] as const
}

export function usePostEventReportsAddEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eventReports.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsAddEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eventReports.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eventReports.add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eventReports.add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports.add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventReportsEditEventReportIdKey() {
  return ['eventReports', '/eventReports/edit/{eventReportId}', 'POST'] as const
}

export function usePostEventReportsEditEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsEditEventReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports.edit(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventReportsDeleteEventReportIdKey() {
  return ['eventReports', '/eventReports/delete/{eventReportId}', 'POST'] as const
}

export function usePostEventReportsDeleteEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsDeleteEventReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports.delete(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventReportsDeleteEventReportIdHardDeleteKey() {
  return ['eventReports', '/eventReports/delete/{eventReportId}/{hardDelete}', 'POST'] as const
}

export function usePostEventReportsDeleteEventReportIdHardDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.delete>[0],
  params2: Parameters<ReturnType<typeof client.eventReports.delete>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsDeleteEventReportIdHardDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.eventReports.delete>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports
          .delete(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventReportsRestoreEventReportIdKey() {
  return ['eventReports', '/eventReports/restore/{eventReportId}', 'POST'] as const
}

export function usePostEventReportsRestoreEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.restore>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsRestoreEventReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports
          .restore(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventReportsIndexKey() {
  return ['eventReports', '/eventReports/index'] as const
}

export function useGetEventReportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventReports.index.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eventReports.index.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventReportsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventReports.index.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventReportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventReports.index.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eventReports.index.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventReportsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventReports.index.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventReportsImportReportFromUrlEventIdKey() {
  return ['eventReports', '/eventReports/importReportFromUrl/{eventId}', 'POST'] as const
}

export function usePostEventReportsImportReportFromUrlEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.importReportFromUrl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventReportsImportReportFromUrlEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.eventReports.importReportFromUrl>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eventReports
          .importReportFromUrl(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsRestSearchKey() {
  return ['events', '/events/restSearch', 'POST'] as const
}

export function usePostEventsRestSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.restSearch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.restSearch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.restSearch.post>[0]
      options?: Parameters<typeof client.events.restSearch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsRestSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.restSearch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.restSearch.post>[0]
        options?: Parameters<typeof client.events.restSearch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.restSearch.post>[0]
            options?: Parameters<typeof client.events.restSearch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.restSearch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsAddKey() {
  return ['events', '/events/add', 'POST'] as const
}

export function usePostEventsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.events.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.add.post>[0]
      options?: Parameters<typeof client.events.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.add.post>[0]
        options?: Parameters<typeof client.events.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.add.post>[0]
            options?: Parameters<typeof client.events.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEventsEditEventIdKey() {
  return ['events', '/events/edit/{eventId}', 'PUT'] as const
}

export function usePutEventsEditEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.events.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.events.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEventsEditEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.events.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.events.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.events.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.events.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEventsDeleteEventIdKey() {
  return ['events', '/events/delete/{eventId}', 'DELETE'] as const
}

export function useDeleteEventsDeleteEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.events.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEventsDeleteEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.events.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.events.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.events.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.delete(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsKey() {
  return ['events', '/events'] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventsIndexKey() {
  return ['events', '/events/index', 'POST'] as const
}

export function usePostEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.index.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.index.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.index.post>[0]
      options?: Parameters<typeof client.events.index.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.index.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.index.post>[0]
        options?: Parameters<typeof client.events.index.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.index.post>[0]
            options?: Parameters<typeof client.events.index.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.index.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsViewEventIdKey(params: Parameters<typeof client.events.view>[0]) {
  return ['events', '/events/view/{eventId}', params] as const
}

export function useGetEventsViewEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsViewEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsViewEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsViewEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventsPublishEventIdKey() {
  return ['events', '/events/publish/{eventId}', 'POST'] as const
}

export function usePostEventsPublishEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.publish>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.publish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.publish>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsPublishEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.publish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.publish>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.events.publish>['post']>[0]
            options?: Parameters<ReturnType<typeof client.events.publish>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.publish(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsUnpublishEventIdKey() {
  return ['events', '/events/unpublish/{eventId}', 'POST'] as const
}

export function usePostEventsUnpublishEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.unpublish>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsUnpublishEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[0]
            options?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.unpublish(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsRemoveTagEventIdTagIdKey() {
  return ['events', '/events/removeTag/{eventId}/{tagId}', 'POST'] as const
}

export function usePostEventsRemoveTagEventIdTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.events.removeTag>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsRemoveTagEventIdTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events
          .removeTag(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsEnrichEventEventIdKey() {
  return ['events', '/events/enrichEvent/{eventId}', 'POST'] as const
}

export function usePostEventsEnrichEventEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.enrichEvent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsEnrichEventEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[0]
        options?: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[0]
            options?: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.enrichEvent(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGalaxiesKey() {
  return ['galaxies', '/galaxies'] as const
}

export function useGetGalaxies<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.galaxies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGalaxiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGalaxies<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.galaxies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGalaxiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGalaxiesKey() {
  return ['galaxies', '/galaxies', 'POST'] as const
}

export function usePostGalaxies<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.galaxies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.galaxies.post>[0]
      options?: Parameters<typeof client.galaxies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.galaxies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.galaxies.post>[0]
        options?: Parameters<typeof client.galaxies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.galaxies.post>[0]
            options?: Parameters<typeof client.galaxies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGalaxiesViewGalaxyIdKey(params: Parameters<typeof client.galaxies.view>[0]) {
  return ['galaxies', '/galaxies/view/{galaxyId}', params] as const
}

export function useGetGalaxiesViewGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxies.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxiesViewGalaxyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxies.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGalaxiesViewGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxies.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxiesViewGalaxyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxies.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGalaxiesUpdateKey() {
  return ['galaxies', '/galaxies/update', 'POST'] as const
}

export function usePostGalaxiesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.galaxies.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.galaxies.update.post>[0]
      options?: Parameters<typeof client.galaxies.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxiesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.galaxies.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.galaxies.update.post>[0]
        options?: Parameters<typeof client.galaxies.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.galaxies.update.post>[0]
            options?: Parameters<typeof client.galaxies.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxies.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGalaxiesDeleteGalaxyIdKey() {
  return ['galaxies', '/galaxies/delete/{galaxyId}', 'DELETE'] as const
}

export function useDeleteGalaxiesDeleteGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGalaxiesDeleteGalaxyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxies.delete(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxiesImportKey() {
  return ['galaxies', '/galaxies/import', 'POST'] as const
}

export function usePostGalaxiesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.galaxies.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.galaxies.import.post>[0]
      options?: Parameters<typeof client.galaxies.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxiesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.galaxies.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.galaxies.import.post>[0]
        options?: Parameters<typeof client.galaxies.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.galaxies.import.post>[0]
            options?: Parameters<typeof client.galaxies.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxies.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxiesExportGalaxyIdKey() {
  return ['galaxies', '/galaxies/export/{galaxyId}', 'POST'] as const
}

export function usePostGalaxiesExportGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.export>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxies.export>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxies.export>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxiesExportGalaxyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxies.export>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxies.export>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.galaxies.export>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxies.export>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxies.export(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxyClustersAddGalaxyIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/add/{galaxyId}', 'POST'] as const
}

export function usePostGalaxyClustersAddGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersAddGalaxyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters.add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutGalaxyClustersEditGalaxyClusterIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/edit/{galaxyClusterId}', 'PUT'] as const
}

export function usePutGalaxyClustersEditGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGalaxyClustersEditGalaxyClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGalaxyClustersIndexGalaxyIdKey(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
) {
  return ['galaxy_clusters', '/galaxy_clusters/index/{galaxyId}', params] as const
}

export function useGetGalaxyClustersIndexGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxyClustersIndexGalaxyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxy_clusters.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGalaxyClustersIndexGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxyClustersIndexGalaxyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxy_clusters.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGalaxyClustersIndexGalaxyIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/index/{galaxyId}', 'POST'] as const
}

export function usePostGalaxyClustersIndexGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersIndexGalaxyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters
          .index(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGalaxyClustersViewGalaxyClusterIdKey(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
) {
  return ['galaxy_clusters', '/galaxy_clusters/view/{galaxyClusterId}', params] as const
}

export function useGetGalaxyClustersViewGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxyClustersViewGalaxyClusterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxy_clusters.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGalaxyClustersViewGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGalaxyClustersViewGalaxyClusterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.galaxy_clusters.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGalaxyClustersPublishGalaxyClusterIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/publish/{galaxyClusterId}', 'POST'] as const
}

export function usePostGalaxyClustersPublishGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.publish>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersPublishGalaxyClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters
          .publish(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxyClustersUnpublishGalaxyClusterIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/unpublish/{galaxyClusterId}', 'POST'] as const
}

export function usePostGalaxyClustersUnpublishGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.unpublish>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersUnpublishGalaxyClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters
          .unpublish(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxyClustersDeleteGalaxyClusterIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/delete/{galaxyClusterId}', 'POST'] as const
}

export function usePostGalaxyClustersDeleteGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersDeleteGalaxyClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters
          .delete(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGalaxyClustersRestoreGalaxyClusterIdKey() {
  return ['galaxy_clusters', '/galaxy_clusters/restore/{galaxyClusterId}', 'POST'] as const
}

export function usePostGalaxyClustersRestoreGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.restore>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGalaxyClustersRestoreGalaxyClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[0]
        options?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.galaxy_clusters
          .restore(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInitiatePasswordResetUserIdFirstTimeResetKey() {
  return ['users', '/users/initiatePasswordReset/{userId}/{firstTimeReset}', 'POST'] as const
}

export function usePostUsersInitiatePasswordResetUserIdFirstTimeReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.initiatePasswordReset>[0],
  params2: Parameters<ReturnType<typeof client.users.initiatePasswordReset>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInitiatePasswordResetUserIdFirstTimeResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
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
              ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.users
          .initiatePasswordReset(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersAddKey() {
  return ['admin', '/admin/users/add', 'POST'] as const
}

export function usePostAdminUsersAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.users.add.post>[0]
      options?: Parameters<typeof client.admin.users.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.users.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.users.add.post>[0]
        options?: Parameters<typeof client.admin.users.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.users.add.post>[0]
            options?: Parameters<typeof client.admin.users.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.users.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminUsersEditUserIdKey() {
  return ['admin', '/admin/users/edit/{userId}', 'PUT'] as const
}

export function usePutAdminUsersEditUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersEditUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.users.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminUsersDeleteUserIdKey() {
  return ['admin', '/admin/users/delete/{userId}', 'DELETE'] as const
}

export function useDeleteAdminUsersDeleteUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminUsersDeleteUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.users
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersKey() {
  return ['admin', '/admin/users'] as const
}

export function useGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminUsersViewUserIdKey(
  params: Parameters<typeof client.admin.users.view>[0],
) {
  return ['admin', '/admin/users/view/{userId}', params] as const
}

export function useGetAdminUsersViewUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.users.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersViewUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsersViewUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.users.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersViewUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersTotpDeleteUserIdKey() {
  return ['users', '/users/totp_delete/{userId}', 'DELETE'] as const
}

export function useDeleteUsersTotpDeleteUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.totp_delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersTotpDeleteUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.totp_delete(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminOrganisationsAddKey() {
  return ['admin', '/admin/organisations/add', 'POST'] as const
}

export function usePostAdminOrganisationsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.organisations.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.organisations.add.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.organisations.add.post>[0]
      options?: Parameters<typeof client.admin.organisations.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminOrganisationsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.organisations.add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.organisations.add.post>[0]
        options?: Parameters<typeof client.admin.organisations.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.organisations.add.post>[0]
            options?: Parameters<typeof client.admin.organisations.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.organisations.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminOrganisationsEditOrganisationIdKey() {
  return ['admin', '/admin/organisations/edit/{organisationId}', 'PUT'] as const
}

export function usePutAdminOrganisationsEditOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organisations.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOrganisationsEditOrganisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.organisations
          .edit(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminOrganisationsDeleteOrganisationIdKey() {
  return ['admin', '/admin/organisations/delete/{organisationId}', 'DELETE'] as const
}

export function useDeleteAdminOrganisationsDeleteOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organisations.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminOrganisationsDeleteOrganisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.organisations
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminLogsKey() {
  return ['admin', '/admin/logs', 'POST'] as const
}

export function usePostAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.logs.post>[0]
      options?: Parameters<typeof client.admin.logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.logs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.logs.post>[0]
        options?: Parameters<typeof client.admin.logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.logs.post>[0]
            options?: Parameters<typeof client.admin.logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsKey() {
  return ['organisations', '/organisations'] as const
}

export function useGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganisationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganisationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsViewOrganisationIdKey(
  params: Parameters<typeof client.organisations.view>[0],
) {
  return ['organisations', '/organisations/view/{organisationId}', params] as const
}

export function useGetOrganisationsViewOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsViewOrganisationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsViewOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsViewOrganisationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostServersAddKey() {
  return ['servers', '/servers/add', 'POST'] as const
}

export function usePostServersAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.servers.add.post>[0]
      options?: Parameters<typeof client.servers.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.servers.add.post>[0]
        options?: Parameters<typeof client.servers.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.servers.add.post>[0]
            options?: Parameters<typeof client.servers.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutServersEditServerIdKey() {
  return ['servers', '/servers/edit/{serverId}', 'PUT'] as const
}

export function usePutServersEditServerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.servers.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.servers.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutServersEditServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.servers.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.servers.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.servers.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.servers.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersDeleteServerIdKey() {
  return ['servers', '/servers/delete/{serverId}', 'POST'] as const
}

export function usePostServersDeleteServerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersDeleteServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.servers.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.servers.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.delete(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetServersKey() {
  return ['servers', '/servers'] as const
}

export function useGetServers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersPullServerIdPullTechniqueKey(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
) {
  return ['servers', '/servers/pull/{serverId}/{pullTechnique}', params, params2] as const
}

export function useGetServersPullServerIdPullTechnique<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.pull>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersPullServerIdPullTechniqueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.pull(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersPullServerIdPullTechnique<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.pull>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersPullServerIdPullTechniqueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.pull(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersPushServerIdPushTechniqueKey(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
) {
  return ['servers', '/servers/push/{serverId}/{pushTechnique}', params, params2] as const
}

export function useGetServersPushServerIdPushTechnique<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.push>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersPushServerIdPushTechniqueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.push(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersPushServerIdPushTechnique<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.push>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersPushServerIdPushTechniqueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.push(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersGetVersionKey() {
  return ['servers', '/servers/getVersion'] as const
}

export function useGetServersGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersGetPyMISPVersionKey() {
  return ['servers', '/servers/getPyMISPVersion'] as const
}

export function useGetServersGetPyMISPVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getPyMISPVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetPyMISPVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getPyMISPVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersGetPyMISPVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getPyMISPVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetPyMISPVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getPyMISPVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersServerSettingsKey() {
  return ['servers', '/servers/serverSettings'] as const
}

export function useGetServersServerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.serverSettings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.serverSettings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.serverSettings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersServerSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.serverSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersServerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.serverSettings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.serverSettings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.serverSettings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersServerSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.serverSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersGetWorkersKey() {
  return ['servers', '/servers/getWorkers'] as const
}

export function useGetServersGetWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getWorkers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getWorkers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersGetWorkersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getWorkers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersGetWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getWorkers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getWorkers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServersGetWorkersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getWorkers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostServersStartWorkerWorkerTypeKey() {
  return ['servers', '/servers/startWorker/{workerType}', 'POST'] as const
}

export function usePostServersStartWorkerWorkerType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.startWorker>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersStartWorkerWorkerTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[0]
            options?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.startWorker(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersStopWorkerWorkerPidKey() {
  return ['servers', '/servers/stopWorker/{workerPid}', 'POST'] as const
}

export function usePostServersStopWorkerWorkerPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.stopWorker>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersStopWorkerWorkerPidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[0]
            options?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.stopWorker(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersKillAllWorkersKey() {
  return ['servers', '/servers/killAllWorkers', 'POST'] as const
}

export function usePostServersKillAllWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.killAllWorkers.post>[0]
      options?: Parameters<typeof client.servers.killAllWorkers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersKillAllWorkersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.killAllWorkers.post>[0]
        options?: Parameters<typeof client.servers.killAllWorkers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.killAllWorkers.post>[0]
            options?: Parameters<typeof client.servers.killAllWorkers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.killAllWorkers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersRestartWorkersKey() {
  return ['servers', '/servers/restartWorkers', 'POST'] as const
}

export function usePostServersRestartWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.restartWorkers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.restartWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.restartWorkers.post>[0]
      options?: Parameters<typeof client.servers.restartWorkers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersRestartWorkersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.servers.restartWorkers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.restartWorkers.post>[0]
        options?: Parameters<typeof client.servers.restartWorkers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.restartWorkers.post>[0]
            options?: Parameters<typeof client.servers.restartWorkers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.restartWorkers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersRestartDeadWorkersKey() {
  return ['servers', '/servers/restartDeadWorkers', 'POST'] as const
}

export function usePostServersRestartDeadWorkers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.restartDeadWorkers.post>[0]
      options?: Parameters<typeof client.servers.restartDeadWorkers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersRestartDeadWorkersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.restartDeadWorkers.post>[0]
        options?: Parameters<typeof client.servers.restartDeadWorkers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.restartDeadWorkers.post>[0]
            options?: Parameters<typeof client.servers.restartDeadWorkers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.restartDeadWorkers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersUpdateKey() {
  return ['servers', '/servers/update', 'POST'] as const
}

export function usePostServersUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.update.post>[0]
      options?: Parameters<typeof client.servers.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.update.post>[0]
        options?: Parameters<typeof client.servers.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.update.post>[0]
            options?: Parameters<typeof client.servers.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersUpdateJSONKey() {
  return ['servers', '/servers/updateJSON', 'POST'] as const
}

export function usePostServersUpdateJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.updateJSON.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.updateJSON.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.updateJSON.post>[0]
      options?: Parameters<typeof client.servers.updateJSON.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersUpdateJSONKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.updateJSON.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.updateJSON.post>[0]
        options?: Parameters<typeof client.servers.updateJSON.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.updateJSON.post>[0]
            options?: Parameters<typeof client.servers.updateJSON.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.updateJSON.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersCacheKey() {
  return ['servers', '/servers/cache', 'POST'] as const
}

export function usePostServersCache<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.cache.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.cache.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.cache.post>[0]
      options?: Parameters<typeof client.servers.cache.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.cache.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.cache.post>[0]
        options?: Parameters<typeof client.servers.cache.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.cache.post>[0]
            options?: Parameters<typeof client.servers.cache.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.cache.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersCreateSyncKey() {
  return ['servers', '/servers/createSync', 'POST'] as const
}

export function usePostServersCreateSync<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.createSync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.createSync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.servers.createSync.post>[0]
      options?: Parameters<typeof client.servers.createSync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersCreateSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.createSync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.servers.createSync.post>[0]
        options?: Parameters<typeof client.servers.createSync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.servers.createSync.post>[0]
            options?: Parameters<typeof client.servers.createSync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.createSync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetServersGetInstanceUUIDKey() {
  return ['servers', '/servers/getInstanceUUID'] as const
}

export function useGetServersGetInstanceUUID<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getInstanceUUID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetInstanceUUIDKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getInstanceUUID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersGetInstanceUUID<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servers.getInstanceUUID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetInstanceUUIDKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getInstanceUUID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServersGetSettingSettingNameKey(
  params: Parameters<typeof client.servers.getSetting>[0],
) {
  return ['servers', '/servers/getSetting/{settingName}', params] as const
}

export function useGetServersGetSettingSettingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.getSetting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.servers.getSetting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetSettingSettingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getSetting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServersGetSettingSettingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.getSetting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.servers.getSetting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServersGetSettingSettingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servers.getSetting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostServersServerSettingsEditSettingNameKey() {
  return ['servers', '/servers/serverSettingsEdit/{settingName}', 'POST'] as const
}

export function usePostServersServerSettingsEditSettingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.serverSettingsEdit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersServerSettingsEditSettingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers
          .serverSettingsEdit(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServersImportKey() {
  return ['servers', '/servers/import', 'POST'] as const
}

export function usePostServersImport<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.servers.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.servers.import.post>[0]
      options?: Parameters<typeof client.servers.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServersImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.servers.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.servers.import.post>[0]
        options?: Parameters<typeof client.servers.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.servers.import.post>[0]
            options?: Parameters<typeof client.servers.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.servers.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupsAddKey() {
  return ['sharing_groups', '/sharing_groups/add', 'POST'] as const
}

export function usePostSharingGroupsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sharing_groups.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sharing_groups.add.post>[0]
      options?: Parameters<typeof client.sharing_groups.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sharing_groups.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sharing_groups.add.post>[0]
        options?: Parameters<typeof client.sharing_groups.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sharing_groups.add.post>[0]
            options?: Parameters<typeof client.sharing_groups.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupsEditSharingGroupIdKey() {
  return ['sharing_groups', '/sharing_groups/edit/{sharingGroupId}', 'POST'] as const
}

export function usePostSharingGroupsEditSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsEditSharingGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups.edit(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSharingGroupsDeleteSharingGroupIdKey() {
  return ['sharing_groups', '/sharing_groups/delete/{sharingGroupId}', 'DELETE'] as const
}

export function useDeleteSharingGroupsDeleteSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSharingGroupsDeleteSharingGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSharingGroupsKey() {
  return ['sharing_groups', '/sharing_groups'] as const
}

export function useGetSharingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sharing_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharingGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sharing_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharingGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharingGroupsViewSharingGroupIdKey(
  params: Parameters<typeof client.sharing_groups.view>[0],
) {
  return ['sharing_groups', '/sharing_groups/view/{sharingGroupId}', params] as const
}

export function useGetSharingGroupsViewSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_groups.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupsViewSharingGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_groups.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharingGroupsViewSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_groups.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupsViewSharingGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_groups.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdKey() {
  return [
    'sharing_groups',
    '/sharing_groups/addOrg/{sharingGroupId}/{organisationId}',
    'POST',
  ] as const
}

export function usePostSharingGroupsAddOrgSharingGroupIdOrganisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.addOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addOrg>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[1]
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
              ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups
          .addOrg(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdKey() {
  return [
    'sharing_groups',
    '/sharing_groups/removeOrg/{sharingGroupId}/{organisationId}',
    'POST',
  ] as const
}

export function usePostSharingGroupsRemoveOrgSharingGroupIdOrganisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.removeOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeOrg>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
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
              ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups
          .removeOrg(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupsAddServerSharingGroupIdServerIdKey() {
  return [
    'sharing_groups',
    '/sharing_groups/addServer/{sharingGroupId}/{serverId}',
    'POST',
  ] as const
}

export function usePostSharingGroupsAddServerSharingGroupIdServerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.addServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addServer>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsAddServerSharingGroupIdServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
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
              ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups
          .addServer(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdKey() {
  return [
    'sharing_groups',
    '/sharing_groups/removeServer/{sharingGroupServerId}/{serverId}',
    'POST',
  ] as const
}

export function usePostSharingGroupsRemoveServerSharingGroupServerIdServerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.removeServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeServer>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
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
              ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_groups
          .removeServer(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupBlueprintsAddKey() {
  return ['sharing_group_blueprints', '/sharing_group_blueprints/add', 'POST'] as const
}

export function usePostSharingGroupBlueprintsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sharing_group_blueprints.add.post>[0]
      options?: Parameters<typeof client.sharing_group_blueprints.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupBlueprintsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sharing_group_blueprints.add.post>[0]
        options?: Parameters<typeof client.sharing_group_blueprints.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sharing_group_blueprints.add.post>[0]
            options?: Parameters<typeof client.sharing_group_blueprints.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_group_blueprints.add.post(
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

export function getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
    'DELETE',
  ] as const
}

export function useDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[1]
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
              ReturnType<typeof client.sharing_group_blueprints.delete>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sharing_group_blueprints.delete>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_group_blueprints
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/detach/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function usePostSharingGroupBlueprintsDetachSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.detach>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sharing_group_blueprints.detach>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_group_blueprints
          .detach(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/edit/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function usePostSharingGroupBlueprintsEditSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_group_blueprints
          .edit(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function usePostSharingGroupBlueprintsExecuteSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.execute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sharing_group_blueprints.execute>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sharing_group_blueprints
          .execute(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSharingGroupBlueprintsIndexKey() {
  return ['sharing_group_blueprints', '/sharing_group_blueprints/index'] as const
}

export function useGetSharingGroupBlueprintsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sharing_group_blueprints.index.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints.index.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharingGroupBlueprintsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sharing_group_blueprints.index.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints.index.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharingGroupBlueprintsViewSharingGroupBlueprintIdKey(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
) {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
    params,
  ] as const
}

export function useGetSharingGroupBlueprintsViewSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsViewSharingGroupBlueprintIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints
          .view(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharingGroupBlueprintsViewSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsViewSharingGroupBlueprintIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints
          .view(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdKey(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
) {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/viewOrgs/{sharingGroupBlueprintId}',
    params,
  ] as const
}

export function useGetSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints
          .viewOrgs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sharing_group_blueprints
          .viewOrgs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeedsKey() {
  return ['feeds', '/feeds'] as const
}

export function useGetFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetFeedsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetFeedsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeedsViewFeedIdKey(params: Parameters<typeof client.feeds.view>[0]) {
  return ['feeds', '/feeds/view/{feedId}', params] as const
}

export function useGetFeedsViewFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.feeds.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsViewFeedIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeedsViewFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.feeds.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsViewFeedIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFeedsAddKey() {
  return ['feeds', '/feeds/add', 'POST'] as const
}

export function usePostFeedsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.feeds.add.post>[0]
      options?: Parameters<typeof client.feeds.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.feeds.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.feeds.add.post>[0]
        options?: Parameters<typeof client.feeds.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.feeds.add.post>[0]
            options?: Parameters<typeof client.feeds.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFeedsEditFeedIdKey() {
  return ['feeds', '/feeds/edit/{feedId}', 'PUT'] as const
}

export function usePutFeedsEditFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.feeds.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.edit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeedsEditFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.feeds.edit>['put']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.edit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.feeds.edit>['put']>[0]
            options?: Parameters<ReturnType<typeof client.feeds.edit>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.edit(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedsEnableFeedIdKey() {
  return ['feeds', '/feeds/enable/{feedId}', 'POST'] as const
}

export function usePostFeedsEnableFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.feeds.enable>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsEnableFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[0]
            options?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.enable(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedsDisableFeedIdKey() {
  return ['feeds', '/feeds/disable/{feedId}', 'POST'] as const
}

export function usePostFeedsDisableFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.feeds.disable>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsDisableFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[0]
            options?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.disable(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedsCacheFeedsCacheFeedsScopeKey() {
  return ['feeds', '/feeds/cacheFeeds/{cacheFeedsScope}', 'POST'] as const
}

export function usePostFeedsCacheFeedsCacheFeedsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.feeds.cacheFeeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsCacheFeedsCacheFeedsScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[0]
            options?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.cacheFeeds(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedsFetchFromFeedFeedIdKey() {
  return ['feeds', '/feeds/fetchFromFeed/{feedId}', 'POST'] as const
}

export function usePostFeedsFetchFromFeedFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.feeds.fetchFromFeed>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsFetchFromFeedFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.fetchFromFeed(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedsFetchFromAllFeedsKey() {
  return ['feeds', '/feeds/fetchFromAllFeeds', 'POST'] as const
}

export function usePostFeedsFetchFromAllFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[0]
      options?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsFetchFromAllFeedsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[0]
        options?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[0]
            options?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.fetchFromAllFeeds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWarninglistsKey() {
  return ['warninglists', '/warninglists'] as const
}

export function useGetWarninglists<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.warninglists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWarninglistsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warninglists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWarninglists<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.warninglists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWarninglistsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warninglists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWarninglistsKey() {
  return ['warninglists', '/warninglists', 'POST'] as const
}

export function usePostWarninglists<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.warninglists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.warninglists.post>[0]
      options?: Parameters<typeof client.warninglists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWarninglistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.warninglists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.warninglists.post>[0]
        options?: Parameters<typeof client.warninglists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.warninglists.post>[0]
            options?: Parameters<typeof client.warninglists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.warninglists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWarninglistsToggleEnableKey() {
  return ['warninglists', '/warninglists/toggleEnable', 'POST'] as const
}

export function usePostWarninglistsToggleEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.warninglists.toggleEnable.post>[0]
      options?: Parameters<typeof client.warninglists.toggleEnable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWarninglistsToggleEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.warninglists.toggleEnable.post>[0]
        options?: Parameters<typeof client.warninglists.toggleEnable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.warninglists.toggleEnable.post>[0]
            options?: Parameters<typeof client.warninglists.toggleEnable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.warninglists.toggleEnable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWarninglistsViewWarninglistIdKey(
  params: Parameters<typeof client.warninglists.view>[0],
) {
  return ['warninglists', '/warninglists/view/{warninglistId}', params] as const
}

export function useGetWarninglistsViewWarninglistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.warninglists.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.warninglists.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWarninglistsViewWarninglistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warninglists.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWarninglistsViewWarninglistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.warninglists.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.warninglists.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWarninglistsViewWarninglistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warninglists.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWarninglistsCheckValueKey() {
  return ['warninglists', '/warninglists/checkValue', 'POST'] as const
}

export function usePostWarninglistsCheckValue<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.checkValue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.warninglists.checkValue.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.warninglists.checkValue.post>[0]
      options?: Parameters<typeof client.warninglists.checkValue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWarninglistsCheckValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.warninglists.checkValue.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.warninglists.checkValue.post>[0]
        options?: Parameters<typeof client.warninglists.checkValue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.warninglists.checkValue.post>[0]
            options?: Parameters<typeof client.warninglists.checkValue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.warninglists.checkValue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWarninglistsUpdateKey() {
  return ['warninglists', '/warninglists/update', 'POST'] as const
}

export function usePostWarninglistsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.warninglists.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.warninglists.update.post>[0]
      options?: Parameters<typeof client.warninglists.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWarninglistsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.warninglists.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.warninglists.update.post>[0]
        options?: Parameters<typeof client.warninglists.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.warninglists.update.post>[0]
            options?: Parameters<typeof client.warninglists.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.warninglists.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNoticelistsKey() {
  return ['noticelists', '/noticelists'] as const
}

export function useGetNoticelists<
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.noticelists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNoticelistsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.noticelists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNoticelists<
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.noticelists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNoticelistsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.noticelists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNoticelistsViewNoticelistIdKey(
  params: Parameters<typeof client.noticelists.view>[0],
) {
  return ['noticelists', '/noticelists/view/{noticelistId}', params] as const
}

export function useGetNoticelistsViewNoticelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.noticelists.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNoticelistsViewNoticelistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.noticelists.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNoticelistsViewNoticelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.noticelists.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNoticelistsViewNoticelistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.noticelists.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNoticelistsToggleEnableNoticelistIdKey() {
  return ['noticelists', '/noticelists/toggleEnable/{noticelistId}', 'POST'] as const
}

export function usePostNoticelistsToggleEnableNoticelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.toggleEnable>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNoticelistsToggleEnableNoticelistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[0]
            options?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.noticelists
          .toggleEnable(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNoticelistsUpdateKey() {
  return ['noticelists', '/noticelists/update', 'POST'] as const
}

export function usePostNoticelistsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.noticelists.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.noticelists.update.post>[0]
      options?: Parameters<typeof client.noticelists.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNoticelistsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.noticelists.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.noticelists.update.post>[0]
        options?: Parameters<typeof client.noticelists.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.noticelists.update.post>[0]
            options?: Parameters<typeof client.noticelists.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.noticelists.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostObjectsRestsearchKey() {
  return ['objects', '/objects/restsearch', 'POST'] as const
}

export function usePostObjectsRestsearch<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.restsearch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.objects.restsearch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.objects.restsearch.post>[0]
      options?: Parameters<typeof client.objects.restsearch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsRestsearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.objects.restsearch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.objects.restsearch.post>[0]
        options?: Parameters<typeof client.objects.restsearch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.objects.restsearch.post>[0]
            options?: Parameters<typeof client.objects.restsearch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects.restsearch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostObjectsAddEventIdObjectTemplateIdKey() {
  return ['objects', '/objects/add/{eventId}/{objectTemplateId}', 'POST'] as const
}

export function usePostObjectsAddEventIdObjectTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.add>[0],
  params2: Parameters<ReturnType<typeof client.objects.add>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsAddEventIdObjectTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects
          .add(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObjectsViewObjectIdKey(params: Parameters<typeof client.objects.view>[0]) {
  return ['objects', '/objects/view/{objectId}', params] as const
}

export function useGetObjectsViewObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsViewObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectsViewObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsViewObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteObjectsDeleteObjectIdHardDeleteKey() {
  return ['objects', '/objects/delete/{objectId}/{hardDelete}', 'DELETE'] as const
}

export function useDeleteObjectsDeleteObjectIdHardDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.delete>[0],
  params2: Parameters<ReturnType<typeof client.objects.delete>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteObjectsDeleteObjectIdHardDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects
          .delete(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSightingsIndexEventIdKey(
  params: Parameters<typeof client.sightings.index>[0],
) {
  return ['sightings', '/sightings/index/{eventId}', params] as const
}

export function useGetSightingsIndexEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sightings.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSightingsIndexEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sightings.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSightingsIndexEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.index>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sightings.index>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSightingsIndexEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sightings.index(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSightingsAddKey() {
  return ['sightings', '/sightings/add', 'POST'] as const
}

export function usePostSightingsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.sightings.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sightings.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sightings.add.post>[0]
      options?: Parameters<typeof client.sightings.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSightingsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sightings.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sightings.add.post>[0]
        options?: Parameters<typeof client.sightings.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sightings.add.post>[0]
            options?: Parameters<typeof client.sightings.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sightings.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSightingsAddAttributeIdKey() {
  return ['sightings', '/sightings/add/{attributeId}', 'POST'] as const
}

export function usePostSightingsAddAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sightings.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sightings.add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSightingsAddAttributeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sightings.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sightings.add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sightings.add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.sightings.add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sightings.add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSightingsDeleteSightingIdKey() {
  return ['sightings', '/sightings/delete/{sightingId}', 'POST'] as const
}

export function usePostSightingsDeleteSightingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSightingsDeleteSightingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sightings.delete(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsKey() {
  return ['tags', '/tags'] as const
}

export function useGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsViewTagIdKey(params: Parameters<typeof client.tags.view>[0]) {
  return ['tags', '/tags/view/{tagId}', params] as const
}

export function useGetTagsViewTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsViewTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsViewTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsViewTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsAddKey() {
  return ['tags', '/tags/add', 'POST'] as const
}

export function usePostTagsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.add.post>[0]
      options?: Parameters<typeof client.tags.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.add.post>[0]
        options?: Parameters<typeof client.tags.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.add.post>[0]
            options?: Parameters<typeof client.tags.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsDeleteTagIdKey() {
  return ['tags', '/tags/delete/{tagId}', 'POST'] as const
}

export function usePostTagsDeleteTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags.delete>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsDeleteTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags.delete>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags.delete>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tags.delete>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags.delete>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.delete(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsEditTagIdKey() {
  return ['tags', '/tags/edit/{tagId}', 'POST'] as const
}

export function usePostTagsEditTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsEditTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.edit(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsSearchTagSearchTermKey(params: Parameters<typeof client.tags.search>[0]) {
  return ['tags', '/tags/search/{tagSearchTerm}', params] as const
}

export function useGetTagsSearchTagSearchTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsSearchTagSearchTermKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsSearchTagSearchTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsSearchTagSearchTermKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthKeysKey() {
  return ['auth_keys', '/auth_keys'] as const
}

export function useGetAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthKeysKey() {
  return ['auth_keys', '/auth_keys', 'POST'] as const
}

export function usePostAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth_keys.post>[0]
      options?: Parameters<typeof client.auth_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth_keys.post>[0]
        options?: Parameters<typeof client.auth_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth_keys.post>[0]
            options?: Parameters<typeof client.auth_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthKeysAddUserIdKey() {
  return ['auth_keys', '/auth_keys/add/{userId}', 'POST'] as const
}

export function usePostAuthKeysAddUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKeysAddUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth_keys.add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthKeysViewAuthKeyIdKey(
  params: Parameters<typeof client.auth_keys.view>[0],
) {
  return ['auth_keys', '/auth_keys/view/{authKeyId}', params] as const
}

export function useGetAuthKeysViewAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth_keys.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthKeysViewAuthKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth_keys.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthKeysViewAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth_keys.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthKeysViewAuthKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth_keys.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthKeysEditAuthKeyIdKey() {
  return ['auth_keys', '/auth_keys/edit/{authKeyId}', 'POST'] as const
}

export function usePostAuthKeysEditAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.edit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKeysEditAuthKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth_keys.edit(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthKeysDeleteAuthKeyIdKey() {
  return ['auth_keys', '/auth_keys/delete/{authKeyId}', 'DELETE'] as const
}

export function useDeleteAuthKeysDeleteAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthKeysDeleteAuthKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth_keys.delete(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserSettingsKey() {
  return ['user_settings', '/user_settings'] as const
}

export function useGetUserSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserSettingsKey() {
  return ['user_settings', '/user_settings', 'POST'] as const
}

export function usePostUserSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_settings.post>[0]
      options?: Parameters<typeof client.user_settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user_settings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_settings.post>[0]
        options?: Parameters<typeof client.user_settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_settings.post>[0]
            options?: Parameters<typeof client.user_settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserSettingsViewUserSettingIdKey(
  params: Parameters<typeof client.user_settings.view>[0],
) {
  return ['user_settings', '/user_settings/view/{userSettingId}', params] as const
}

export function useGetUserSettingsViewUserSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_settings.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsViewUserSettingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSettingsViewUserSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_settings.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsViewUserSettingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserSettingsSetSettingUserIdUserSettingNameKey() {
  return ['user_settings', '/user_settings/setSetting/{userId}/{userSettingName}', 'POST'] as const
}

export function usePostUserSettingsSetSettingUserIdUserSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.setSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.setSetting>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSettingsSetSettingUserIdUserSettingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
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
              ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.user_settings
          .setSetting(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserSettingsGetSettingUserIdUserSettingNameKey(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
) {
  return [
    'user_settings',
    '/user_settings/getSetting/{userId}/{userSettingName}',
    params,
    params2,
  ] as const
}

export function useGetUserSettingsGetSettingUserIdUserSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsGetSettingUserIdUserSettingNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings
          .getSetting(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSettingsGetSettingUserIdUserSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsGetSettingUserIdUserSettingNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_settings
          .getSetting(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserSettingsDeleteUserSettingIdKey() {
  return ['user_settings', '/user_settings/delete/{userSettingId}', 'DELETE'] as const
}

export function useDeleteUserSettingsDeleteUserSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.delete>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserSettingsDeleteUserSettingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_settings
          .delete(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxonomiesKey() {
  return ['taxonomies', '/taxonomies'] as const
}

export function useGetTaxonomies<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.taxonomies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxonomiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomies<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.taxonomies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxonomiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaxonomiesViewTaxonomyIdKey(
  params: Parameters<typeof client.taxonomies.view>[0],
) {
  return ['taxonomies', '/taxonomies/view/{taxonomyId}', params] as const
}

export function useGetTaxonomiesViewTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesViewTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomiesViewTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.view>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesViewTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.view(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTaxonomiesEnableTaxonomyIdKey() {
  return ['taxonomies', '/taxonomies/enable/{taxonomyId}', 'POST'] as const
}

export function usePostTaxonomiesEnableTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.enable>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxonomiesEnableTaxonomyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[0]
            options?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxonomies.enable(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTaxonomiesDisableTaxonomyIdKey() {
  return ['taxonomies', '/taxonomies/disable/{taxonomyId}', 'POST'] as const
}

export function usePostTaxonomiesDisableTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.disable>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxonomiesDisableTaxonomyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[0]
        options?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[0]
            options?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxonomies.disable(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTaxonomiesUpdateKey() {
  return ['taxonomies', '/taxonomies/update', 'POST'] as const
}

export function usePostTaxonomiesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomies.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.taxonomies.update.post>[0]
      options?: Parameters<typeof client.taxonomies.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxonomiesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.taxonomies.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.taxonomies.update.post>[0]
        options?: Parameters<typeof client.taxonomies.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.taxonomies.update.post>[0]
            options?: Parameters<typeof client.taxonomies.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxonomies.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxonomiesTaxonomyTagsTaxonomyIdKey(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
) {
  return ['taxonomies', '/taxonomies/taxonomy_tags/{taxonomyId}', params] as const
}

export function useGetTaxonomiesTaxonomyTagsTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesTaxonomyTagsTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.taxonomy_tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomiesTaxonomyTagsTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesTaxonomyTagsTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.taxonomy_tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaxonomiesExportTaxonomyIdKey(
  params: Parameters<typeof client.taxonomies.export>[0],
) {
  return ['taxonomies', '/taxonomies/export/{taxonomyId}', params] as const
}

export function useGetTaxonomiesExportTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.export>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.export>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesExportTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.export(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomiesExportTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.export>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxonomies.export>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomiesExportTaxonomyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomies.export(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
