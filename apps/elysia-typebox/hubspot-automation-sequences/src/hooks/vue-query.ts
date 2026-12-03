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

export function getAutomationKey() {
  return ['automation'] as const
}

export function getAutomationSequences202609QueryKey(
  options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09', keyArgs] as const
}

export function getAutomationSequences202609QueryOptions(
  options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0],
) {
  return {
    queryKey: getAutomationSequences202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences['2026-09'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationSequences202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationSequences202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences['2026-09'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAutomationSequences202609EnrollmentsMutationKey() {
  return ['automation', '/automation/sequences/2026-09/enrollments', 'POST'] as const
}

export function getPostAutomationSequences202609EnrollmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>[0]
      options: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationSequences202609EnrollmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.sequences['2026-09'].enrollments.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationSequences202609Enrollments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>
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
              ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.automation.sequences)['2026-09']['enrollments']['post']
            >[0]
            options: Parameters<
              (typeof client.automation.sequences)['2026-09']['enrollments']['post']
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
  const mutationDefaults = getPostAutomationSequences202609EnrollmentsMutationOptions<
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

export function getAutomationSequences202609EnrollmentsContactContactIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0]
  >,
) {
  return [
    'automation',
    '/automation/sequences/2026-09/enrollments/contact/{contactId}',
    toValue(params),
  ] as const
}

export function getAutomationSequences202609EnrollmentsContactContactIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAutomationSequences202609EnrollmentsContactContactIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences['2026-09'].enrollments
        .contact(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609EnrollmentsContactContactId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.automation.sequences)['2026-09']['enrollments']['contact']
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
                  (typeof client.automation.sequences)['2026-09']['enrollments']['contact']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationSequences202609EnrollmentsContactContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAutomationSequences202609EnrollmentsContactContactIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences['2026-09'].enrollments
          .contact(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAutomationSequences202609ServiceaccountsEnrollmentsMutationKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    'POST',
  ] as const
}

export function getPostAutomationSequences202609ServiceaccountsEnrollmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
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
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationSequences202609ServiceaccountsEnrollmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.sequences[
        '2026-09'
      ].serviceaccounts.enrollments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationSequences202609ServiceaccountsEnrollments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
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
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
            >[0]
            options?: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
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
    getPostAutomationSequences202609ServiceaccountsEnrollmentsMutationOptions<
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

export function getAutomationSequences202609ServiceaccountsSequencesQueryKey(
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09/serviceaccounts/sequences', keyArgs] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesQueryOptions(
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0],
) {
  return {
    queryKey: getAutomationSequences202609ServiceaccountsSequencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences[
        '2026-09'
      ].serviceaccounts.sequences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609ServiceaccountsSequences<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationSequences202609ServiceaccountsSequencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences[
          '2026-09'
        ].serviceaccounts.sequences.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAutomationSequences202609ServiceaccountsSequencesMutationKey() {
  return ['automation', '/automation/sequences/2026-09/serviceaccounts/sequences', 'POST'] as const
}

export function getPostAutomationSequences202609ServiceaccountsSequencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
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
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationSequences202609ServiceaccountsSequencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.sequences[
        '2026-09'
      ].serviceaccounts.sequences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationSequences202609ServiceaccountsSequences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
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
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
            >[0]
            options?: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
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
  const mutationDefaults = getPostAutomationSequences202609ServiceaccountsSequencesMutationOptions<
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

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
) {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    toValue(params),
  ] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609ServiceaccountsSequencesSequenceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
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
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    'PUT',
  ] as const
}

export function getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationSequences202609ServiceaccountsSequencesSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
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
  const mutationDefaults =
    getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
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

export function getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    'DELETE',
  ] as const
}

export function getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationSequences202609ServiceaccountsSequencesSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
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
  const mutationDefaults =
    getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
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

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
    >['performance']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}/performance',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
    >['performance']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(toValue(params))
        .performance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['performance']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
        >['performance']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
                >['performance']['get']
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
                  (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
                >['performance']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['performance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(toValue(params))
          .performance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationSequences202609SequenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation.sequences)['2026-09']>[0]>,
  options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/sequences/2026-09/{sequenceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAutomationSequences202609SequenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation.sequences)['2026-09']>[0]>,
  options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationSequences202609SequenceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.sequences['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationSequences202609SequenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation.sequences)['2026-09']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationSequences202609SequenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAutomationSequences202609SequenceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.sequences['2026-09'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
