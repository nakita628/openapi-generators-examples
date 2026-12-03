import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4BoundariesKey() {
  return ['v4', '/v4/boundaries', 'POST'] as const
}

export function usePostV4Boundaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.boundaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.boundaries.post>[0]
      options?: Parameters<typeof client.v4.boundaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4BoundariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.boundaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.boundaries.post>[0]
        options?: Parameters<typeof client.v4.boundaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.boundaries.post>[0]
            options?: Parameters<typeof client.v4.boundaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.boundaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4BoundariesQueryKey() {
  return ['v4', '/v4/boundaries/query', 'POST'] as const
}

export function usePostV4BoundariesQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.boundaries.query.post>[0]
      options?: Parameters<typeof client.v4.boundaries.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4BoundariesQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.boundaries.query.post>[0]
        options?: Parameters<typeof client.v4.boundaries.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.boundaries.query.post>[0]
            options?: Parameters<typeof client.v4.boundaries.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.boundaries.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4BoundariesBoundaryIdKey(
  params: Parameters<typeof client.v4.boundaries>[0],
) {
  return ['v4', '/v4/boundaries/{boundaryId}', params] as const
}

export function useGetV4BoundariesBoundaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.boundaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4BoundariesBoundaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.boundaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4BoundariesBoundaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.boundaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4BoundariesBoundaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.boundaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4ExportsKey() {
  return ['v4', '/v4/exports', 'POST'] as const
}

export function usePostV4Exports<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.exports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.exports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.exports.post>[0]
      options?: Parameters<typeof client.v4.exports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.exports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.exports.post>[0]
        options?: Parameters<typeof client.v4.exports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.exports.post>[0]
            options?: Parameters<typeof client.v4.exports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ExportsExportIdContentsKey(
  params: Parameters<typeof client.v4.exports>[0],
) {
  return ['v4', '/v4/exports/{exportId}/contents', params] as const
}

export function useGetV4ExportsExportIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ExportsExportIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.exports(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ExportsExportIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ExportsExportIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.exports(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ExportsExportIdStatusKey(params: Parameters<typeof client.v4.exports>[0]) {
  return ['v4', '/v4/exports/{exportId}/status', params] as const
}

export function useGetV4ExportsExportIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ExportsExportIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.exports(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ExportsExportIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ExportsExportIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.exports(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdKey(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
) {
  return [
    'v4',
    '/v4/farmOrganizations/{farmOrganizationType}/{farmOrganizationId}',
    params,
    params2,
  ] as const
}

export function useGetV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .farmOrganizations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .farmOrganizations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4FieldsKey(options?: Parameters<typeof client.v4.fields.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields', keyArgs] as const
}

export function useGetV4Fields<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Fields<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4FieldsAllKey(options?: Parameters<typeof client.v4.fields.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields/all', keyArgs] as const
}

export function useGetV4FieldsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.fields.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4FieldsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.fields.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4FieldsFieldIdKey(params: Parameters<typeof client.v4.fields>[0]) {
  return ['v4', '/v4/fields/{fieldId}', params] as const
}

export function useGetV4FieldsFieldId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4FieldsFieldId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4FieldsFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsAppliedKey(
  options: Parameters<typeof client.v4.layers.asApplied.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asApplied', keyArgs] as const
}

export function useGetV4LayersAsApplied<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asApplied.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsAppliedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asApplied.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsApplied<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asApplied.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsAppliedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asApplied.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsAppliedActivityIdContentsKey(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
) {
  return ['v4', '/v4/layers/asApplied/{activityId}/contents', params] as const
}

export function useGetV4LayersAsAppliedActivityIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsAppliedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asApplied(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsAppliedActivityIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsAppliedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asApplied(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsHarvestedKey(
  options: Parameters<typeof client.v4.layers.asHarvested.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asHarvested', keyArgs] as const
}

export function useGetV4LayersAsHarvested<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asHarvested.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsHarvestedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asHarvested.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsHarvested<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asHarvested.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsHarvestedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asHarvested.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsHarvestedActivityIdContentsKey(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
) {
  return ['v4', '/v4/layers/asHarvested/{activityId}/contents', params] as const
}

export function useGetV4LayersAsHarvestedActivityIdContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsHarvestedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .asHarvested(params)
          .contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsHarvestedActivityIdContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsHarvestedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .asHarvested(params)
          .contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsPlantedKey(
  options: Parameters<typeof client.v4.layers.asPlanted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asPlanted', keyArgs] as const
}

export function useGetV4LayersAsPlanted<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asPlanted.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsPlantedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asPlanted.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsPlanted<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.layers.asPlanted.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsPlantedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asPlanted.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersAsPlantedActivityIdContentsKey(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
) {
  return ['v4', '/v4/layers/asPlanted/{activityId}/contents', params] as const
}

export function useGetV4LayersAsPlantedActivityIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsPlantedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asPlanted(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersAsPlantedActivityIdContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersAsPlantedActivityIdContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.asPlanted(params).contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersScoutingObservationsKey(
  options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/scoutingObservations', keyArgs] as const
}

export function useGetV4LayersScoutingObservations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.scoutingObservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersScoutingObservations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers.scoutingObservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersScoutingObservationsScoutingObservationIdKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
) {
  return ['v4', '/v4/layers/scoutingObservations/{scoutingObservationId}', params] as const
}

export function useGetV4LayersScoutingObservationsScoutingObservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersScoutingObservationsScoutingObservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments',
    params,
  ] as const
}

export function useGetV4LayersScoutingObservationsScoutingObservationIdAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersScoutingObservationsScoutingObservationIdAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments/{attachmentId}/contents',
    params,
    params2,
  ] as const
}

export function useGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
            >['contents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
      >['contents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
            >['contents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .attachments(params2)
          .contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
            >['contents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
      >['contents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
            >['contents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(params)
          .attachments(params2)
          .contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4OperationsAllKey(
  options?: Parameters<typeof client.v4.operations.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/operations/all', keyArgs] as const
}

export function useGetV4OperationsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.operations.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.operations.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4OperationsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.operations.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4OperationsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.operations.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.operations.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4OperationsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.operations.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ResourceOwnersResourceOwnerIdKey(
  params: Parameters<typeof client.v4.resourceOwners>[0],
) {
  return ['v4', '/v4/resourceOwners/{resourceOwnerId}', params] as const
}

export function useGetV4ResourceOwnersResourceOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resourceOwners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourceOwnersResourceOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.resourceOwners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ResourceOwnersResourceOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resourceOwners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourceOwnersResourceOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.resourceOwners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UploadsKey() {
  return ['v4', '/v4/uploads', 'POST'] as const
}

export function usePostV4Uploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.uploads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.uploads.post>[0]
      options?: Parameters<typeof client.v4.uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.uploads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.uploads.post>[0]
        options?: Parameters<typeof client.v4.uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.uploads.post>[0]
            options?: Parameters<typeof client.v4.uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UploadsStatusQueryKey() {
  return ['v4', '/v4/uploads/status/query', 'POST'] as const
}

export function usePostV4UploadsStatusQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.uploads.status.query.post>[0]
      options?: Parameters<typeof client.v4.uploads.status.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UploadsStatusQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.uploads.status.query.post>[0]
        options?: Parameters<typeof client.v4.uploads.status.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.uploads.status.query.post>[0]
            options?: Parameters<typeof client.v4.uploads.status.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads.status.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4UploadsUploadIdKey() {
  return ['v4', '/v4/uploads/{uploadId}', 'PUT'] as const
}

export function usePutV4UploadsUploadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
        options: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
        options: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
            options: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UploadsUploadIdStatusKey(params: Parameters<typeof client.v4.uploads>[0]) {
  return ['v4', '/v4/uploads/{uploadId}/status', params] as const
}

export function useGetV4UploadsUploadIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UploadsUploadIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.uploads(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UploadsUploadIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UploadsUploadIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.uploads(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
