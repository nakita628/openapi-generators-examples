import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV20180820Key() {
  return ['v20180820'] as const
}

export function getPutV20180820BucketNameKey() {
  return ['v20180820', '/v20180820/bucket/{name}', 'PUT'] as const
}

export function usePutV20180820BucketName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820.bucket(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820JobsXAmzAccountIdKey(
  options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/jobs#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820JobsXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820JobsXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820['jobs#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820JobsXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820JobsXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820['jobs#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV20180820JobsXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/jobs#x-amz-account-id', 'POST'] as const
}

export function usePostV20180820JobsXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[0]
      options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820JobsXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[0]
        options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[0]
            options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820['jobs#x-amz-account-id'].post(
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

export function getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/async-requests/mrap/create#x-amz-account-id', 'POST'] as const
}

export function usePostV20180820AsyncRequestsMrapCreateXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
        >[0]
        options: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
            >[0]
            options: Parameters<
              (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820['async-requests'].mrap[
          'create#x-amz-account-id'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820AccesspointNamePolicyXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
) {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', params] as const
}

export function useGetV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820AccesspointNamePolicyXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820AccesspointNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policy#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820AccesspointNamePolicyXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', 'DELETE'] as const
}

export function useDeleteV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820AccesspointNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policy#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    'PUT',
  ] as const
}

export function usePutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['put']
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
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policy#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    'DELETE',
  ] as const
}

export function useDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['delete']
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
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policy#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['lifecycleconfiguration#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['lifecycleconfiguration#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    'PUT',
  ] as const
}

export function usePutV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['put']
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
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['lifecycleconfiguration#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    'DELETE',
  ] as const
}

export function useDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.bucket
        >['lifecycleconfiguration#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['delete']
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
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['lifecycleconfiguration#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820BucketNamePolicyXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', params] as const
}

export function useGetV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820BucketNamePolicyXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['policy#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820BucketNamePolicyXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', 'DELETE'] as const
}

export function useDeleteV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820BucketNamePolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['policy#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820BucketNameReplicationXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', params] as const
}

export function useGetV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameReplicationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['replication#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameReplicationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['replication#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820BucketNameReplicationXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNameReplicationXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['replication#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820BucketNameReplicationXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', 'DELETE'] as const
}

export function useDeleteV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820BucketNameReplicationXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['replication#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820BucketNameTaggingXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', params] as const
}

export function useGetV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820BucketNameTaggingXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNameTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['tagging#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820BucketNameTaggingXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', 'DELETE'] as const
}

export function useDeleteV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820BucketNameTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['tagging#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820JobsIdTaggingXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.jobs>[0],
) {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', params] as const
}

export function useGetV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820JobsIdTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820JobsIdTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820JobsIdTaggingXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820JobsIdTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['tagging#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820JobsIdTaggingXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', 'DELETE'] as const
}

export function useDeleteV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820JobsIdTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['tagging#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/async-requests/mrap/delete#x-amz-account-id', 'POST'] as const
}

export function usePostV20180820AsyncRequestsMrapDeleteXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
        >[0]
        options: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
            >[0]
            options: Parameters<
              (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820['async-requests'].mrap[
          'delete#x-amz-account-id'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/configuration/publicAccessBlock#x-amz-account-id'] as const
}

export function useGetV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820.configuration['publicAccessBlock#x-amz-account-id'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820.configuration['publicAccessBlock#x-amz-account-id'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    'PUT',
  ] as const
}

export function usePutV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820.configuration[
          'publicAccessBlock#x-amz-account-id'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    'DELETE',
  ] as const
}

export function useDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820.configuration[
          'publicAccessBlock#x-amz-account-id'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.storagelens>[0],
) {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .storagelens(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .storagelens(params)
          ['tagging#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    'PUT',
  ] as const
}

export function usePutV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .storagelens(params)
          ['tagging#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    'DELETE',
  ] as const
}

export function useDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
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
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .storagelens(params)
          ['tagging#x-amz-account-id'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/configuration#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['configuration#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['configuration#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['configuration#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['configuration#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/configuration#x-amz-account-id',
    'PUT',
  ] as const
}

export function usePutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['put']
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
                typeof client.v20180820.accesspointforobjectlambda
              >['configuration#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['configuration#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['configuration#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820AccesspointNamePolicyStatusXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspoint/{name}/policyStatus#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820AccesspointNamePolicyStatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointNamePolicyStatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policyStatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointNamePolicyStatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointNamePolicyStatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspoint(params)
          ['policyStatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policyStatus#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policyStatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policyStatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policyStatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policyStatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .accesspointforobjectlambda(params)
          ['policyStatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820BucketNameVersioningXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/versioning#x-amz-account-id', params] as const
}

export function useGetV20180820BucketNameVersioningXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameVersioningXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['versioning#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketNameVersioningXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketNameVersioningXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['versioning#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20180820BucketNameVersioningXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/bucket/{name}/versioning#x-amz-account-id', 'PUT'] as const
}

export function usePutV20180820BucketNameVersioningXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20180820BucketNameVersioningXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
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
              ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .bucket(params)
          ['versioning#x-amz-account-id'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820MrapInstancesNamePolicyXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return ['v20180820', '/v20180820/mrap/instances/{name}/policy#x-amz-account-id', params] as const
}

export function useGetV20180820MrapInstancesNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820MrapInstancesNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesNamePolicyXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['policy#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820MrapInstancesNamePolicystatusXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return [
    'v20180820',
    '/v20180820/mrap/instances/{name}/policystatus#x-amz-account-id',
    params,
  ] as const
}

export function useGetV20180820MrapInstancesNamePolicystatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.mrap.instances
            >['policystatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesNamePolicystatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.mrap.instances
            >['policystatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['policystatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820MrapInstancesNamePolicystatusXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.mrap.instances
            >['policystatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesNamePolicystatusXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.mrap.instances
            >['policystatus#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['policystatus#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820MrapInstancesMrapRoutesXAmzAccountIdKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return ['v20180820', '/v20180820/mrap/instances/{mrap}/routes#x-amz-account-id', params] as const
}

export function useGetV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesMrapRoutesXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['routes#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesMrapRoutesXAmzAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['routes#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdKey() {
  return ['v20180820', '/v20180820/mrap/instances/{mrap}/routes#x-amz-account-id', 'PATCH'] as const
}

export function usePatchV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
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
              ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820.mrap
          .instances(params)
          ['routes#x-amz-account-id'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20180820AccesspointXAmzAccountIdKey(
  options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/accesspoint#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820AccesspointXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['accesspoint#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['accesspoint#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820AccesspointforobjectlambdaXAmzAccountIdKey(
  options: Parameters<
    (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/accesspointforobjectlambda#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820AccesspointforobjectlambdaXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['accesspointforobjectlambda#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820AccesspointforobjectlambdaXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820AccesspointforobjectlambdaXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['accesspointforobjectlambda#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820MrapInstancesXAmzAccountIdKey(
  options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/mrap/instances#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820MrapInstancesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820.mrap['instances#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820MrapInstancesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820MrapInstancesXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820.mrap['instances#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820BucketXAmzAccountIdKey(
  options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/bucket#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820BucketXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820['bucket#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820BucketXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820BucketXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20180820['bucket#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV20180820StoragelensXAmzAccountIdKey(
  options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/storagelens#x-amz-account-id', keyArgs] as const
}

export function useGetV20180820StoragelensXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820StoragelensXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['storagelens#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20180820StoragelensXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20180820StoragelensXAmzAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v20180820['storagelens#x-amz-account-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdKey() {
  return [
    'v20180820',
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
    'POST',
  ] as const
}

export function usePostV20180820AsyncRequestsMrapPutPolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
        >[0]
        options: Parameters<
          (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
            >[0]
            options: Parameters<
              (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820['async-requests'].mrap[
          'put-policy#x-amz-account-id'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV20180820JobsIdPriorityXAmzAccountIdPriorityKey() {
  return ['v20180820', '/v20180820/jobs/{id}/priority#x-amz-account-id&priority', 'POST'] as const
}

export function usePostV20180820JobsIdPriorityXAmzAccountIdPriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820JobsIdPriorityXAmzAccountIdPriorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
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
              ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['priority#x-amz-account-id&priority'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusKey() {
  return [
    'v20180820',
    '/v20180820/jobs/{id}/status#x-amz-account-id&requestedJobStatus',
    'POST',
  ] as const
}

export function usePostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.jobs
        >['status#x-amz-account-id&requestedJobStatus']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.jobs
            >['status#x-amz-account-id&requestedJobStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.jobs
          >['status#x-amz-account-id&requestedJobStatus']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.jobs
          >['status#x-amz-account-id&requestedJobStatus']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v20180820.jobs
            >['status#x-amz-account-id&requestedJobStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v20180820.jobs
          >['status#x-amz-account-id&requestedJobStatus']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.v20180820.jobs
          >['status#x-amz-account-id&requestedJobStatus']['post']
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
                typeof client.v20180820.jobs
              >['status#x-amz-account-id&requestedJobStatus']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.v20180820.jobs
              >['status#x-amz-account-id&requestedJobStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20180820
          .jobs(params)
          ['status#x-amz-account-id&requestedJobStatus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
