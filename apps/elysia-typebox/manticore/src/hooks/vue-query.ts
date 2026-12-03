import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getPostSearchMutationKey() {
  return ['search', '/search', 'POST'] as const
}

export function getPostSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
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
  const mutationDefaults = getPostSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAutocompleteMutationKey() {
  return ['autocomplete', '/autocomplete', 'POST'] as const
}

export function getPostAutocompleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.autocomplete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.autocomplete.post>[0]
      options?: Parameters<typeof client.autocomplete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutocompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.autocomplete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.autocomplete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.autocomplete.post>[0]
            options?: Parameters<typeof client.autocomplete.post>[1]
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
  const mutationDefaults = getPostAutocompleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBulkMutationKey() {
  return ['bulk', '/bulk', 'POST'] as const
}

export function getPostBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.post>[0]
      options?: Parameters<typeof client.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bulk.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bulk.post>[0]
            options?: Parameters<typeof client.bulk.post>[1]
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
  const mutationDefaults = getPostBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteMutationKey() {
  return ['delete', '/delete', 'POST'] as const
}

export function getPostDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delete.post>[0]
      options?: Parameters<typeof client.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.delete.post>[0]
            options?: Parameters<typeof client.delete.post>[1]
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
  const mutationDefaults = getPostDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInsertMutationKey() {
  return ['insert', '/insert', 'POST'] as const
}

export function getPostInsertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.insert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.insert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.insert.post>[0]
      options?: Parameters<typeof client.insert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsert<
  TError = Exclude<Awaited<ReturnType<typeof client.insert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.insert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.insert.post>[0]
            options?: Parameters<typeof client.insert.post>[1]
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
  const mutationDefaults = getPostInsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPqTableSearchMutationKey() {
  return ['pq', '/pq/{table}/search', 'POST'] as const
}

export function getPostPqTableSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pq>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pq>['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.pq>['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPqTableSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pq(toValue(params)).search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPqTableSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pq>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pq>['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pq>['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.pq>['search']['post']>[1]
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
  const mutationDefaults = getPostPqTableSearchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReplaceMutationKey() {
  return ['replace', '/replace', 'POST'] as const
}

export function getPostReplaceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.replace.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.replace.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.replace.post>[0]
      options?: Parameters<typeof client.replace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReplace<
  TError = Exclude<Awaited<ReturnType<typeof client.replace.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.replace.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.replace.post>[0]
            options?: Parameters<typeof client.replace.post>[1]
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
  const mutationDefaults = getPostReplaceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSqlMutationKey() {
  return ['sql', '/sql', 'POST'] as const
}

export function getPostSqlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sql.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sql.post>[0]
      options?: Parameters<typeof client.sql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSql<
  TError = Exclude<Awaited<ReturnType<typeof client.sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sql.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sql.post>[0]
            options?: Parameters<typeof client.sql.post>[1]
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
  const mutationDefaults = getPostSqlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.token.post>[0]
            options?: Parameters<typeof client.token.post>[1]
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
  const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateMutationKey() {
  return ['update', '/update', 'POST'] as const
}

export function getPostUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.update.post>[0]
      options?: Parameters<typeof client.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.update.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.update.post>[0]
            options?: Parameters<typeof client.update.post>[1]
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
  const mutationDefaults = getPostUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTableUpdateIdMutationKey() {
  return ['{table}', '/{table}/_update/{id}', 'POST'] as const
}

export function getPostTableUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['_update']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTableUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        ._update(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['_update']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['_update']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['_update']>['post']>[1]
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
  const mutationDefaults = getPostTableUpdateIdMutationOptions<TError, TOnMutateResult>(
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
