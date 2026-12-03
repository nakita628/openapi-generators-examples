import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAutocompleteKey() {
  return ['autocomplete'] as const
}

export function getBulkKey() {
  return ['bulk'] as const
}

export function getDeleteKey() {
  return ['delete'] as const
}

export function getInsertKey() {
  return ['insert'] as const
}

export function getPqKey() {
  return ['pq'] as const
}

export function getReplaceKey() {
  return ['replace'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSqlKey() {
  return ['sql'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getUpdateKey() {
  return ['update'] as const
}

export function getTableKey() {
  return ['{table}'] as const
}

export function getPostSearchKey() {
  return ['search', '/search', 'POST'] as const
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.post>[0]
        options?: Parameters<typeof client.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAutocompleteKey() {
  return ['autocomplete', '/autocomplete', 'POST'] as const
}

export function usePostAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.autocomplete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.autocomplete.post>[0]
      options?: Parameters<typeof client.autocomplete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutocompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.autocomplete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.autocomplete.post>[0]
        options?: Parameters<typeof client.autocomplete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.autocomplete.post>[0]
            options?: Parameters<typeof client.autocomplete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.autocomplete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBulkKey() {
  return ['bulk', '/bulk', 'POST'] as const
}

export function usePostBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bulk.post>[0]
      options?: Parameters<typeof client.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bulk.post>[0]
        options?: Parameters<typeof client.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bulk.post>[0]
            options?: Parameters<typeof client.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteKey() {
  return ['delete', '/delete', 'POST'] as const
}

export function usePostDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.delete.post>[0]
      options?: Parameters<typeof client.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.delete.post>[0]
        options?: Parameters<typeof client.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.delete.post>[0]
            options?: Parameters<typeof client.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsertKey() {
  return ['insert', '/insert', 'POST'] as const
}

export function usePostInsert<
  TError = Exclude<Awaited<ReturnType<typeof client.insert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.insert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.insert.post>[0]
      options?: Parameters<typeof client.insert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.insert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.insert.post>[0]
        options?: Parameters<typeof client.insert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.insert.post>[0]
            options?: Parameters<typeof client.insert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPqTableSearchKey() {
  return ['pq', '/pq/{table}/search', 'POST'] as const
}

export function usePostPqTableSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pq>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pq>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pq>['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPqTableSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pq>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pq>['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pq>['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.pq>['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pq(params).search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReplaceKey() {
  return ['replace', '/replace', 'POST'] as const
}

export function usePostReplace<
  TError = Exclude<Awaited<ReturnType<typeof client.replace.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.replace.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.replace.post>[0]
      options?: Parameters<typeof client.replace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.replace.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.replace.post>[0]
        options?: Parameters<typeof client.replace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.replace.post>[0]
            options?: Parameters<typeof client.replace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSqlKey() {
  return ['sql', '/sql', 'POST'] as const
}

export function usePostSql<
  TError = Exclude<Awaited<ReturnType<typeof client.sql.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sql.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.sql.post>[0]; options?: Parameters<typeof client.sql.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sql.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sql.post>[0]
        options?: Parameters<typeof client.sql.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sql.post>[0]
            options?: Parameters<typeof client.sql.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTokenKey() {
  return ['token', '/token', 'POST'] as const
}

export function usePostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.token.post>[0]
        options?: Parameters<typeof client.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.token.post>[0]
            options?: Parameters<typeof client.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateKey() {
  return ['update', '/update', 'POST'] as const
}

export function usePostUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.update.post>[0]
      options?: Parameters<typeof client.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.update.post>[0]
        options?: Parameters<typeof client.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.update.post>[0]
            options?: Parameters<typeof client.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTableUpdateIdKey() {
  return ['{table}', '/{table}/_update/{id}', 'POST'] as const
}

export function usePostTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['_update']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTableUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)._update(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
