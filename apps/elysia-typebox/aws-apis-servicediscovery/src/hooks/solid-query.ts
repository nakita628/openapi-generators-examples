import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.CreateService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314CreateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.CreateService']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314CreateServiceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314DeleteService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314DeleteServiceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314GetInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314GetInstanceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314GetNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314GetNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314GetOperationMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetOperationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314GetOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314GetOperation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314GetOperationMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314GetServiceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314GetServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314GetServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.GetService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314GetService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.GetService']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314GetServiceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314ListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314ListInstancesMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314ListNamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314ListNamespacesMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314ListOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314ListOperationsMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314ListServicesMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314ListServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.ListServices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314ListServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListServices']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314ListServicesMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314RegisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314RegisterInstanceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314TagResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53AutoNamingV20170314TagResourceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UntagResourceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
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
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceMutationOptions<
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

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceMutationKey() {
  return [
    '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53AutoNamingV20170314UpdateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']>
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
                (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService']['post']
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
      getPostXAmzTargetRoute53AutoNamingV20170314UpdateServiceMutationOptions<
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
