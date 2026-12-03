import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314CreateServiceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314DeleteServiceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314GetInstanceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314GetNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314GetOperationKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314GetServiceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.GetService'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314ListInstancesKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314ListNamespacesKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314ListOperationsKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314ListServicesKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314RegisterInstanceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314TagResourceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UntagResourceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'] as const
}

export function getXAmzTargetRoute53AutoNamingV20170314UpdateServiceKey() {
  return ['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService'] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314CreateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.CreateService'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314DeleteNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314DeleteService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314DeregisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314DiscoverInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314GetInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314GetNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetOperationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314GetOperation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314GetOperationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetServiceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314GetService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314GetServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.GetService'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314ListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314ListNamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314ListOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListServicesKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314ListServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314ListServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.ListServices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314RegisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314TagResourceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53AutoNamingV20170314UpdateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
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
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
