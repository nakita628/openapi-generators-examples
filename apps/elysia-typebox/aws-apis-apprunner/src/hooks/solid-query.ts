import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAppRunnerAssociateCustomDomainKey() {
  return ['#X-Amz-Target=AppRunner.AssociateCustomDomain'] as const
}

export function getXAmzTargetAppRunnerCreateAutoScalingConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration'] as const
}

export function getXAmzTargetAppRunnerCreateConnectionKey() {
  return ['#X-Amz-Target=AppRunner.CreateConnection'] as const
}

export function getXAmzTargetAppRunnerCreateObservabilityConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration'] as const
}

export function getXAmzTargetAppRunnerCreateServiceKey() {
  return ['#X-Amz-Target=AppRunner.CreateService'] as const
}

export function getXAmzTargetAppRunnerCreateVpcConnectorKey() {
  return ['#X-Amz-Target=AppRunner.CreateVpcConnector'] as const
}

export function getXAmzTargetAppRunnerCreateVpcIngressConnectionKey() {
  return ['#X-Amz-Target=AppRunner.CreateVpcIngressConnection'] as const
}

export function getXAmzTargetAppRunnerDeleteAutoScalingConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration'] as const
}

export function getXAmzTargetAppRunnerDeleteConnectionKey() {
  return ['#X-Amz-Target=AppRunner.DeleteConnection'] as const
}

export function getXAmzTargetAppRunnerDeleteObservabilityConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration'] as const
}

export function getXAmzTargetAppRunnerDeleteServiceKey() {
  return ['#X-Amz-Target=AppRunner.DeleteService'] as const
}

export function getXAmzTargetAppRunnerDeleteVpcConnectorKey() {
  return ['#X-Amz-Target=AppRunner.DeleteVpcConnector'] as const
}

export function getXAmzTargetAppRunnerDeleteVpcIngressConnectionKey() {
  return ['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection'] as const
}

export function getXAmzTargetAppRunnerDescribeAutoScalingConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration'] as const
}

export function getXAmzTargetAppRunnerDescribeCustomDomainsKey() {
  return ['#X-Amz-Target=AppRunner.DescribeCustomDomains'] as const
}

export function getXAmzTargetAppRunnerDescribeObservabilityConfigurationKey() {
  return ['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration'] as const
}

export function getXAmzTargetAppRunnerDescribeServiceKey() {
  return ['#X-Amz-Target=AppRunner.DescribeService'] as const
}

export function getXAmzTargetAppRunnerDescribeVpcConnectorKey() {
  return ['#X-Amz-Target=AppRunner.DescribeVpcConnector'] as const
}

export function getXAmzTargetAppRunnerDescribeVpcIngressConnectionKey() {
  return ['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection'] as const
}

export function getXAmzTargetAppRunnerDisassociateCustomDomainKey() {
  return ['#X-Amz-Target=AppRunner.DisassociateCustomDomain'] as const
}

export function getXAmzTargetAppRunnerListAutoScalingConfigurationsKey() {
  return ['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations'] as const
}

export function getXAmzTargetAppRunnerListConnectionsKey() {
  return ['#X-Amz-Target=AppRunner.ListConnections'] as const
}

export function getXAmzTargetAppRunnerListObservabilityConfigurationsKey() {
  return ['#X-Amz-Target=AppRunner.ListObservabilityConfigurations'] as const
}

export function getXAmzTargetAppRunnerListOperationsKey() {
  return ['#X-Amz-Target=AppRunner.ListOperations'] as const
}

export function getXAmzTargetAppRunnerListServicesKey() {
  return ['#X-Amz-Target=AppRunner.ListServices'] as const
}

export function getXAmzTargetAppRunnerListTagsForResourceKey() {
  return ['#X-Amz-Target=AppRunner.ListTagsForResource'] as const
}

export function getXAmzTargetAppRunnerListVpcConnectorsKey() {
  return ['#X-Amz-Target=AppRunner.ListVpcConnectors'] as const
}

export function getXAmzTargetAppRunnerListVpcIngressConnectionsKey() {
  return ['#X-Amz-Target=AppRunner.ListVpcIngressConnections'] as const
}

export function getXAmzTargetAppRunnerPauseServiceKey() {
  return ['#X-Amz-Target=AppRunner.PauseService'] as const
}

export function getXAmzTargetAppRunnerResumeServiceKey() {
  return ['#X-Amz-Target=AppRunner.ResumeService'] as const
}

export function getXAmzTargetAppRunnerStartDeploymentKey() {
  return ['#X-Amz-Target=AppRunner.StartDeployment'] as const
}

export function getXAmzTargetAppRunnerTagResourceKey() {
  return ['#X-Amz-Target=AppRunner.TagResource'] as const
}

export function getXAmzTargetAppRunnerUntagResourceKey() {
  return ['#X-Amz-Target=AppRunner.UntagResource'] as const
}

export function getXAmzTargetAppRunnerUpdateServiceKey() {
  return ['#X-Amz-Target=AppRunner.UpdateService'] as const
}

export function getXAmzTargetAppRunnerUpdateVpcIngressConnectionKey() {
  return ['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection'] as const
}

export function getPostXAmzTargetAppRunnerAssociateCustomDomainMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.AssociateCustomDomain',
    '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerAssociateCustomDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerAssociateCustomDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.AssociateCustomDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerAssociateCustomDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerAssociateCustomDomainMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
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
      getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateConnection',
    '/#X-Amz-Target=AppRunner.CreateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.CreateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerCreateConnectionMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateObservabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateObservabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateObservabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.CreateObservabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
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
      getPostXAmzTargetAppRunnerCreateObservabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateService',
    '/#X-Amz-Target=AppRunner.CreateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.CreateService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerCreateServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateVpcConnectorMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateVpcConnector',
    '/#X-Amz-Target=AppRunner.CreateVpcConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateVpcConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateVpcConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.CreateVpcConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerCreateVpcConnectorMutationOptions<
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

export function getPostXAmzTargetAppRunnerCreateVpcIngressConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerCreateVpcIngressConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerCreateVpcIngressConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.CreateVpcIngressConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerCreateVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerCreateVpcIngressConnectionMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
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
      getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteConnection',
    '/#X-Amz-Target=AppRunner.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDeleteConnectionMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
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
      getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteService',
    '/#X-Amz-Target=AppRunner.DeleteService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDeleteServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteVpcConnectorMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteVpcConnector',
    '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteVpcConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteVpcConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteVpcConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDeleteVpcConnectorMutationOptions<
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

export function getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DeleteVpcIngressConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDeleteVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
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
      getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeCustomDomainsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeCustomDomains',
    '/#X-Amz-Target=AppRunner.DescribeCustomDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeCustomDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeCustomDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeCustomDomains'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeCustomDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDescribeCustomDomainsMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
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
      getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeService',
    '/#X-Amz-Target=AppRunner.DescribeService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDescribeServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeVpcConnectorMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeVpcConnector',
    '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeVpcConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeVpcConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeVpcConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDescribeVpcConnectorMutationOptions<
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

export function getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.DescribeVpcIngressConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDescribeVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionMutationOptions<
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

export function getPostXAmzTargetAppRunnerDisassociateCustomDomainMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.DisassociateCustomDomain',
    '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerDisassociateCustomDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerDisassociateCustomDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.DisassociateCustomDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerDisassociateCustomDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerDisassociateCustomDomainMutationOptions<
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

export function getPostXAmzTargetAppRunnerListAutoScalingConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListAutoScalingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListAutoScalingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.ListAutoScalingConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListAutoScalingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListAutoScalingConfigurationsMutationOptions<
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

export function getPostXAmzTargetAppRunnerListConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListConnections',
    '/#X-Amz-Target=AppRunner.ListConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ListConnections'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListConnectionsMutationOptions<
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

export function getPostXAmzTargetAppRunnerListObservabilityConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
    '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListObservabilityConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListObservabilityConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.ListObservabilityConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListObservabilityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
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
      getPostXAmzTargetAppRunnerListObservabilityConfigurationsMutationOptions<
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

export function getPostXAmzTargetAppRunnerListOperationsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListOperations',
    '/#X-Amz-Target=AppRunner.ListOperations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListOperationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ListOperations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListOperations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListOperationsMutationOptions<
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

export function getPostXAmzTargetAppRunnerListServicesMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListServices',
    '/#X-Amz-Target=AppRunner.ListServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ListServices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListServices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListServicesMutationOptions<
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

export function getPostXAmzTargetAppRunnerListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListTagsForResource',
    '/#X-Amz-Target=AppRunner.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAppRunnerListVpcConnectorsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListVpcConnectors',
    '/#X-Amz-Target=AppRunner.ListVpcConnectors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListVpcConnectorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListVpcConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ListVpcConnectors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListVpcConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListVpcConnectorsMutationOptions<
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

export function getPostXAmzTargetAppRunnerListVpcIngressConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ListVpcIngressConnections',
    '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerListVpcIngressConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerListVpcIngressConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.ListVpcIngressConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerListVpcIngressConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerListVpcIngressConnectionsMutationOptions<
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

export function getPostXAmzTargetAppRunnerPauseServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.PauseService',
    '/#X-Amz-Target=AppRunner.PauseService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerPauseServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerPauseServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.PauseService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerPauseService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerPauseServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerResumeServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.ResumeService',
    '/#X-Amz-Target=AppRunner.ResumeService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerResumeServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerResumeServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.ResumeService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerResumeService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerResumeServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerStartDeploymentMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.StartDeployment',
    '/#X-Amz-Target=AppRunner.StartDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerStartDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerStartDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.StartDeployment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerStartDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerStartDeploymentMutationOptions<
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

export function getPostXAmzTargetAppRunnerTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.TagResource',
    '/#X-Amz-Target=AppRunner.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerTagResourceMutationOptions<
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

export function getPostXAmzTargetAppRunnerUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.UntagResource',
    '/#X-Amz-Target=AppRunner.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerUntagResourceMutationOptions<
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

export function getPostXAmzTargetAppRunnerUpdateServiceMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.UpdateService',
    '/#X-Amz-Target=AppRunner.UpdateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerUpdateServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerUpdateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AppRunner.UpdateService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerUpdateService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAppRunnerUpdateServiceMutationOptions<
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

export function getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionMutationKey() {
  return [
    '#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AppRunner.UpdateVpcIngressConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAppRunnerUpdateVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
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
                (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionMutationOptions<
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
