import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetIoTSecuredTunnelingCloseTunnelKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel'] as const
}

export function getXAmzTargetIoTSecuredTunnelingDescribeTunnelKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel'] as const
}

export function getXAmzTargetIoTSecuredTunnelingListTagsForResourceKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource'] as const
}

export function getXAmzTargetIoTSecuredTunnelingListTunnelsKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.ListTunnels'] as const
}

export function getXAmzTargetIoTSecuredTunnelingOpenTunnelKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel'] as const
}

export function getXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken'] as const
}

export function getXAmzTargetIoTSecuredTunnelingTagResourceKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.TagResource'] as const
}

export function getXAmzTargetIoTSecuredTunnelingUntagResourceKey() {
  return ['#X-Amz-Target=IoTSecuredTunneling.UntagResource'] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingCloseTunnelKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingCloseTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingCloseTunnelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel'].post(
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

export function getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingDescribeTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
    '/#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIoTSecuredTunnelingListTunnelsKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
    '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingListTunnels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingListTunnelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.ListTunnels'].post(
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

export function getPostXAmzTargetIoTSecuredTunnelingOpenTunnelKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingOpenTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingOpenTunnelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel'].post(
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

export function getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
    '/#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIoTSecuredTunnelingTagResourceKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.TagResource',
    '/#X-Amz-Target=IoTSecuredTunneling.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.TagResource'].post(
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

export function getPostXAmzTargetIoTSecuredTunnelingUntagResourceKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.UntagResource',
    '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIoTSecuredTunnelingUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIoTSecuredTunnelingUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IoTSecuredTunneling.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
