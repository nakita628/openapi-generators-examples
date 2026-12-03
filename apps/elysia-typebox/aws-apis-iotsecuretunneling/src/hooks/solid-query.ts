import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetIoTSecuredTunnelingCloseTunnelMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingCloseTunnelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingCloseTunnelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingCloseTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.CloseTunnel']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingCloseTunnelMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingDescribeTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']>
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
                (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingDescribeTunnelMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
    '/#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingListTunnelsMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
    '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingListTunnelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingListTunnelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.ListTunnels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingListTunnels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.ListTunnels']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingListTunnelsMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingOpenTunnelMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
    '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingOpenTunnelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingOpenTunnelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingOpenTunnel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.OpenTunnel']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingOpenTunnelMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
    '/#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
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
          (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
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
                (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken']['post']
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
      getPostXAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingTagResourceMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.TagResource',
    '/#X-Amz-Target=IoTSecuredTunneling.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingTagResourceMutationOptions<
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

export function getPostXAmzTargetIoTSecuredTunnelingUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=IoTSecuredTunneling.UntagResource',
    '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIoTSecuredTunnelingUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIoTSecuredTunnelingUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=IoTSecuredTunneling.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIoTSecuredTunnelingUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IoTSecuredTunneling.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetIoTSecuredTunnelingUntagResourceMutationOptions<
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
