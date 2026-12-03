import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOperationCancelJobActionCancelJobKey() {
  return ['#Operation=CancelJob&Action=CancelJob'] as const
}

export function getOperationCreateJobActionCreateJobKey() {
  return ['#Operation=CreateJob&Action=CreateJob'] as const
}

export function getOperationGetShippingLabelActionGetShippingLabelKey() {
  return ['#Operation=GetShippingLabel&Action=GetShippingLabel'] as const
}

export function getOperationGetStatusActionGetStatusKey() {
  return ['#Operation=GetStatus&Action=GetStatus'] as const
}

export function getOperationListJobsActionListJobsKey() {
  return ['#Operation=ListJobs&Action=ListJobs'] as const
}

export function getOperationUpdateJobActionUpdateJobKey() {
  return ['#Operation=UpdateJob&Action=UpdateJob'] as const
}

export function getGetOperationCancelJobActionCancelJobKey(
  options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=CancelJob&Action=CancelJob',
    '/#Operation=CancelJob&Action=CancelJob',
    keyArgs,
  ] as const
}

export function useGetOperationCancelJobActionCancelJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationCancelJobActionCancelJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=CancelJob&Action=CancelJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationCancelJobActionCancelJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationCancelJobActionCancelJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=CancelJob&Action=CancelJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationCancelJobActionCancelJobKey() {
  return [
    '#Operation=CancelJob&Action=CancelJob',
    '/#Operation=CancelJob&Action=CancelJob',
    'POST',
  ] as const
}

export function usePostOperationCancelJobActionCancelJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationCancelJobActionCancelJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[0]
        options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Operation=CancelJob&Action=CancelJob'].post(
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

export function getGetOperationCreateJobActionCreateJobKey(
  options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=CreateJob&Action=CreateJob',
    '/#Operation=CreateJob&Action=CreateJob',
    keyArgs,
  ] as const
}

export function useGetOperationCreateJobActionCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationCreateJobActionCreateJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=CreateJob&Action=CreateJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationCreateJobActionCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationCreateJobActionCreateJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=CreateJob&Action=CreateJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationCreateJobActionCreateJobKey() {
  return [
    '#Operation=CreateJob&Action=CreateJob',
    '/#Operation=CreateJob&Action=CreateJob',
    'POST',
  ] as const
}

export function usePostOperationCreateJobActionCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationCreateJobActionCreateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[0]
        options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Operation=CreateJob&Action=CreateJob'].post(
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

export function getGetOperationGetShippingLabelActionGetShippingLabelKey(
  options: Parameters<
    (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=GetShippingLabel&Action=GetShippingLabel',
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    keyArgs,
  ] as const
}

export function useGetOperationGetShippingLabelActionGetShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationGetShippingLabelActionGetShippingLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=GetShippingLabel&Action=GetShippingLabel'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationGetShippingLabelActionGetShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationGetShippingLabelActionGetShippingLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=GetShippingLabel&Action=GetShippingLabel'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationGetShippingLabelActionGetShippingLabelKey() {
  return [
    '#Operation=GetShippingLabel&Action=GetShippingLabel',
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    'POST',
  ] as const
}

export function usePostOperationGetShippingLabelActionGetShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationGetShippingLabelActionGetShippingLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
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
              (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Operation=GetShippingLabel&Action=GetShippingLabel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOperationGetStatusActionGetStatusKey(
  options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=GetStatus&Action=GetStatus',
    '/#Operation=GetStatus&Action=GetStatus',
    keyArgs,
  ] as const
}

export function useGetOperationGetStatusActionGetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationGetStatusActionGetStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=GetStatus&Action=GetStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationGetStatusActionGetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationGetStatusActionGetStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=GetStatus&Action=GetStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationGetStatusActionGetStatusKey() {
  return [
    '#Operation=GetStatus&Action=GetStatus',
    '/#Operation=GetStatus&Action=GetStatus',
    'POST',
  ] as const
}

export function usePostOperationGetStatusActionGetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[0]
      options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationGetStatusActionGetStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[0]
        options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[0]
            options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Operation=GetStatus&Action=GetStatus'].post(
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

export function getGetOperationListJobsActionListJobsKey(
  options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=ListJobs&Action=ListJobs',
    '/#Operation=ListJobs&Action=ListJobs',
    keyArgs,
  ] as const
}

export function useGetOperationListJobsActionListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationListJobsActionListJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=ListJobs&Action=ListJobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationListJobsActionListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationListJobsActionListJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=ListJobs&Action=ListJobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationListJobsActionListJobsKey() {
  return [
    '#Operation=ListJobs&Action=ListJobs',
    '/#Operation=ListJobs&Action=ListJobs',
    'POST',
  ] as const
}

export function usePostOperationListJobsActionListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[0]
      options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationListJobsActionListJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[0]
        options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[0]
            options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Operation=ListJobs&Action=ListJobs'].post(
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

export function getGetOperationUpdateJobActionUpdateJobKey(
  options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=UpdateJob&Action=UpdateJob',
    '/#Operation=UpdateJob&Action=UpdateJob',
    keyArgs,
  ] as const
}

export function useGetOperationUpdateJobActionUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationUpdateJobActionUpdateJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=UpdateJob&Action=UpdateJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationUpdateJobActionUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationUpdateJobActionUpdateJobKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Operation=UpdateJob&Action=UpdateJob'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOperationUpdateJobActionUpdateJobKey() {
  return [
    '#Operation=UpdateJob&Action=UpdateJob',
    '/#Operation=UpdateJob&Action=UpdateJob',
    'POST',
  ] as const
}

export function usePostOperationUpdateJobActionUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationUpdateJobActionUpdateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[0]
        options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Operation=UpdateJob&Action=UpdateJob'].post(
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
