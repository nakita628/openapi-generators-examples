import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706AddEndpointsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706CreateListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeleteListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
  ] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706DescribeListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
  ] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListListenersKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706TagResourceKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UntagResourceKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
  ] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706UpdateListenerKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener'] as const
}

export function getXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrKey() {
  return ['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr'] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706AddEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706CreateListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeleteListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706DescribeListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListAccelerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListListenersMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListListenersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListListenersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListListeners<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']>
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListListenersMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706TagResourceMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.TagResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetGlobalAcceleratorV20180706TagResourceMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706UpdateListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerMutationOptions<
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

export function getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrMutationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
    'POST',
  ] as const
}

export function getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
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
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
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
                (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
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
      getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrMutationOptions<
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
