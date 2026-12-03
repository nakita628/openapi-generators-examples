import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1TableIndexKey(options?: Parameters<typeof client.v1.table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/table/', keyArgs] as const
}

export function useGetV1TableIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.table.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.table.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TableIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TableIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.table.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.table.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TableIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TableNameCreateIndexKey() {
  return ['v1', '/v1/table/{name}/create/', 'POST'] as const
}

export function usePostV1TableNameCreateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameCreateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameQueryIndexKey() {
  return ['v1', '/v1/table/{name}/query/', 'POST'] as const
}

export function usePostV1TableNameQueryIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameQueryIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameInsertIndexKey() {
  return ['v1', '/v1/table/{name}/insert/', 'POST'] as const
}

export function usePostV1TableNameInsertIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameInsertIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameMergeInsertIndexKey() {
  return ['v1', '/v1/table/{name}/merge_insert/', 'POST'] as const
}

export function usePostV1TableNameMergeInsertIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameMergeInsertIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .table(params)
          .merge_insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameDeleteIndexKey() {
  return ['v1', '/v1/table/{name}/delete/', 'POST'] as const
}

export function usePostV1TableNameDeleteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameDeleteIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameDropIndexKey() {
  return ['v1', '/v1/table/{name}/drop/', 'POST'] as const
}

export function usePostV1TableNameDropIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameDropIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).drop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameDescribeIndexKey() {
  return ['v1', '/v1/table/{name}/describe/', 'POST'] as const
}

export function usePostV1TableNameDescribeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameDescribeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).describe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameIndexListIndexKey() {
  return ['v1', '/v1/table/{name}/index/list/', 'POST'] as const
}

export function usePostV1TableNameIndexListIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameIndexListIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.table(params).index.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameCreateIndexIndexKey() {
  return ['v1', '/v1/table/{name}/create_index/', 'POST'] as const
}

export function usePostV1TableNameCreateIndexIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameCreateIndexIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .table(params)
          .create_index.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameCreateScalarIndexIndexKey() {
  return ['v1', '/v1/table/{name}/create_scalar_index/', 'POST'] as const
}

export function usePostV1TableNameCreateScalarIndexIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameCreateScalarIndexIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.table>['create_scalar_index']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .table(params)
          .create_scalar_index.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TableNameIndexIndexNameDropIndexKey() {
  return ['v1', '/v1/table/{name}/index/{index_name}/drop/', 'POST'] as const
}

export function usePostV1TableNameIndexIndexNameDropIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.table>[0],
  params2: Parameters<ReturnType<typeof client.v1.table>['index']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TableNameIndexIndexNameDropIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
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
              ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .table(params)
          .index(params2)
          .drop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
