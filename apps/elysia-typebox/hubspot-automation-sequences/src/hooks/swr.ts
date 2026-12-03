import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAutomationKey() {
  return ['automation'] as const
}

export function getGetAutomationSequences202609Key(
  options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09', keyArgs] as const
}

export function useGetAutomationSequences202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.automation.sequences)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationSequences202609EnrollmentsKey() {
  return ['automation', '/automation/sequences/2026-09/enrollments', 'POST'] as const
}

export function usePostAutomationSequences202609Enrollments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>[0]
      options: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationSequences202609EnrollmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['post']>[0]
        options: Parameters<
          (typeof client.automation.sequences)['2026-09']['enrollments']['post']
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
              (typeof client.automation.sequences)['2026-09']['enrollments']['post']
            >[0]
            options: Parameters<
              (typeof client.automation.sequences)['2026-09']['enrollments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.sequences['2026-09'].enrollments.post(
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

export function getGetAutomationSequences202609EnrollmentsContactContactIdKey(
  params: Parameters<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>[0],
) {
  return [
    'automation',
    '/automation/sequences/2026-09/enrollments/contact/{contactId}',
    params,
  ] as const
}

export function useGetAutomationSequences202609EnrollmentsContactContactId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609EnrollmentsContactContactIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].enrollments
          .contact(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609EnrollmentsContactContactId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.automation.sequences)['2026-09']['enrollments']['contact']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609EnrollmentsContactContactIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].enrollments
          .contact(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationSequences202609ServiceaccountsEnrollmentsKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationSequences202609ServiceaccountsEnrollmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
        >[0]
        options?: Parameters<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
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
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
            >[0]
            options?: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['enrollments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.sequences[
          '2026-09'
        ].serviceaccounts.enrollments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationSequences202609ServiceaccountsSequencesKey(
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09/serviceaccounts/sequences', keyArgs] as const
}

export function useGetAutomationSequences202609ServiceaccountsSequences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.sequences['2026-09'].serviceaccounts.sequences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609ServiceaccountsSequences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.sequences['2026-09'].serviceaccounts.sequences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationSequences202609ServiceaccountsSequencesKey() {
  return ['automation', '/automation/sequences/2026-09/serviceaccounts/sequences', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationSequences202609ServiceaccountsSequencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
        >[0]
        options?: Parameters<
          (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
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
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
            >[0]
            options?: Parameters<
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.sequences[
          '2026-09'
        ].serviceaccounts.sequences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdKey(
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

export function useGetAutomationSequences202609ServiceaccountsSequencesSequenceId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609ServiceaccountsSequencesSequenceId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationSequences202609ServiceaccountsSequencesSequenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdKey() {
  return [
    'automation',
    '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAutomationSequences202609ServiceaccountsSequencesSequenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceKey(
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

export function useGetAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['performance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceKey(
            params,
            clientOptions,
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
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
            >['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .performance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
      >['performance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceKey(
            params,
            clientOptions,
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
              (typeof client.automation.sequences)['2026-09']['serviceaccounts']['sequences']
            >['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.sequences['2026-09'].serviceaccounts
          .sequences(params)
          .performance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationSequences202609SequenceIdKey(
  params: Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/sequences/2026-09/{sequenceId}', params, keyArgs] as const
}

export function useGetAutomationSequences202609SequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609SequenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.sequences['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationSequences202609SequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.sequences)['2026-09']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationSequences202609SequenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.sequences)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.sequences['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
