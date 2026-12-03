import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706AddEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706AddEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706CreateListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706CreateListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeleteListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeleteListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706DescribeListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706DescribeListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListAccelerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListListenersKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListListeners<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListListenersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706RemoveEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706TagResourceKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.TagResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706UpdateListener<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706UpdateListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrKey() {
  return [
    '#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
    '/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
    'POST',
  ] as const
}

export function usePostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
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
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
