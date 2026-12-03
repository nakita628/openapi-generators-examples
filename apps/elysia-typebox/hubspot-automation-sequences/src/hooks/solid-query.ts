import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAutomationSequences202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationSequences202609QueryKey>
  >({
    queryKey: getAutomationSequences202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences['2026-09'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationSequences202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAutomationSequences202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAutomationSequences202609Enrollments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAutomationSequences202609EnrollmentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationSequences202609EnrollmentsContactContactIdQueryKey(
  params: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0],
) {
  return [
    'automation',
    '/automation/sequences/2026-09/enrollments/contact/{contactId}',
    params,
  ] as const
}

export function getAutomationSequences202609EnrollmentsContactContactIdQueryOptions<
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
  params: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0],
  options?: Parameters<
    ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAutomationSequences202609EnrollmentsContactContactIdQueryKey>
  >({
    queryKey: getAutomationSequences202609EnrollmentsContactContactIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences['2026-09'].enrollments
        .contact(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609EnrollmentsContactContactId<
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
  params: () => Parameters<
    (typeof client.automation.sequences)['2026-09']['enrollments']['contact']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAutomationSequences202609EnrollmentsContactContactIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationSequences202609EnrollmentsContactContactIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAutomationSequences202609ServiceaccountsEnrollments<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAutomationSequences202609ServiceaccountsEnrollmentsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationSequences202609ServiceaccountsSequencesQueryKey(
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09/serviceaccounts/sequences', keyArgs] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesQueryOptions<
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
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesQueryKey>
  >({
    queryKey: getAutomationSequences202609ServiceaccountsSequencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences[
        '2026-09'
      ].serviceaccounts.sequences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609ServiceaccountsSequences<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationSequences202609ServiceaccountsSequencesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAutomationSequences202609ServiceaccountsSequences<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAutomationSequences202609ServiceaccountsSequencesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey(
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
) {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    params,
  ] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryOptions<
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
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey>
  >({
    queryKey: getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609ServiceaccountsSequencesSequenceId<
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
  params: () => Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationSequences202609ServiceaccountsSequencesSequenceIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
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
        .sequences(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAutomationSequences202609ServiceaccountsSequencesSequenceId<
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
  params: () => Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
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
        .sequences(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAutomationSequences202609ServiceaccountsSequencesSequenceId<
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
  params: () => Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey(
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryOptions<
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
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
    >['performance']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey
    >
  >({
    queryKey: getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
        .sequences(params)
        .performance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance<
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
  params: () => Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['performance']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAutomationSequences202609SequenceIdQueryKey(
  params: Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09/{sequenceId}', params, keyArgs] as const
}

export function getAutomationSequences202609SequenceIdQueryOptions<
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
  params: Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationSequences202609SequenceIdQueryKey>
  >({
    queryKey: getAutomationSequences202609SequenceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.sequences['2026-09'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationSequences202609SequenceId<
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
  params: () => Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationSequences202609SequenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAutomationSequences202609SequenceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
