import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAppRunnerAssociateCustomDomainKey() {
  return [
    '#X-Amz-Target=AppRunner.AssociateCustomDomain',
    '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerAssociateCustomDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerAssociateCustomDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.AssociateCustomDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.AssociateCustomDomain'].post(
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

export function getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateAutoScalingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerCreateConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateConnection',
    '/#X-Amz-Target=AppRunner.CreateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.CreateConnection'].post(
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

export function getPostXAmzTargetAppRunnerCreateObservabilityConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateObservabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateObservabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.CreateObservabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerCreateServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateService',
    '/#X-Amz-Target=AppRunner.CreateService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateService']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.CreateService'].post(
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

export function getPostXAmzTargetAppRunnerCreateVpcConnectorKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateVpcConnector',
    '/#X-Amz-Target=AppRunner.CreateVpcConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateVpcConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.CreateVpcConnector'].post(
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

export function getPostXAmzTargetAppRunnerCreateVpcIngressConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerCreateVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerCreateVpcIngressConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.CreateVpcIngressConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.CreateVpcIngressConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteAutoScalingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDeleteConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteConnection',
    '/#X-Amz-Target=AppRunner.DeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteConnection'].post(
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

export function getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteObservabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDeleteServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteService',
    '/#X-Amz-Target=AppRunner.DeleteService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteService']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteService'].post(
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

export function getPostXAmzTargetAppRunnerDeleteVpcConnectorKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteVpcConnector',
    '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteVpcConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DeleteVpcConnector'].post(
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

export function getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDeleteVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDeleteVpcIngressConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DeleteVpcIngressConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DeleteVpcIngressConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
    '/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeAutoScalingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeAutoScalingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDescribeCustomDomainsKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeCustomDomains',
    '/#X-Amz-Target=AppRunner.DescribeCustomDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeCustomDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeCustomDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeCustomDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeCustomDomains'].post(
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

export function getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
    '/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeObservabilityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeObservabilityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDescribeServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeService',
    '/#X-Amz-Target=AppRunner.DescribeService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeService'].post(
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

export function getPostXAmzTargetAppRunnerDescribeVpcConnectorKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeVpcConnector',
    '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeVpcConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeVpcConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.DescribeVpcConnector'].post(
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

export function getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDescribeVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDescribeVpcIngressConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DescribeVpcIngressConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DescribeVpcIngressConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerDisassociateCustomDomainKey() {
  return [
    '#X-Amz-Target=AppRunner.DisassociateCustomDomain',
    '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerDisassociateCustomDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerDisassociateCustomDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.DisassociateCustomDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.DisassociateCustomDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerListAutoScalingConfigurationsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListAutoScalingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListAutoScalingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListAutoScalingConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.ListAutoScalingConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerListConnectionsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListConnections',
    '/#X-Amz-Target=AppRunner.ListConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ListConnections'].post(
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

export function getPostXAmzTargetAppRunnerListObservabilityConfigurationsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
    '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListObservabilityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListObservabilityConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListObservabilityConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.ListObservabilityConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerListOperationsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListOperations',
    '/#X-Amz-Target=AppRunner.ListOperations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListOperations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListOperations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ListOperations'].post(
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

export function getPostXAmzTargetAppRunnerListServicesKey() {
  return [
    '#X-Amz-Target=AppRunner.ListServices',
    '/#X-Amz-Target=AppRunner.ListServices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListServices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListServices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ListServices'].post(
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

export function getPostXAmzTargetAppRunnerListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AppRunner.ListTagsForResource',
    '/#X-Amz-Target=AppRunner.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ListTagsForResource'].post(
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

export function getPostXAmzTargetAppRunnerListVpcConnectorsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListVpcConnectors',
    '/#X-Amz-Target=AppRunner.ListVpcConnectors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListVpcConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListVpcConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcConnectors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ListVpcConnectors'].post(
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

export function getPostXAmzTargetAppRunnerListVpcIngressConnectionsKey() {
  return [
    '#X-Amz-Target=AppRunner.ListVpcIngressConnections',
    '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerListVpcIngressConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerListVpcIngressConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.ListVpcIngressConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.ListVpcIngressConnections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAppRunnerPauseServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.PauseService',
    '/#X-Amz-Target=AppRunner.PauseService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerPauseService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerPauseServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.PauseService']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.PauseService'].post(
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

export function getPostXAmzTargetAppRunnerResumeServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.ResumeService',
    '/#X-Amz-Target=AppRunner.ResumeService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerResumeService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerResumeServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.ResumeService']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.ResumeService'].post(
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

export function getPostXAmzTargetAppRunnerStartDeploymentKey() {
  return [
    '#X-Amz-Target=AppRunner.StartDeployment',
    '/#X-Amz-Target=AppRunner.StartDeployment',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerStartDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerStartDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.StartDeployment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.StartDeployment'].post(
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

export function getPostXAmzTargetAppRunnerTagResourceKey() {
  return [
    '#X-Amz-Target=AppRunner.TagResource',
    '/#X-Amz-Target=AppRunner.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.TagResource'].post(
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

export function getPostXAmzTargetAppRunnerUntagResourceKey() {
  return [
    '#X-Amz-Target=AppRunner.UntagResource',
    '/#X-Amz-Target=AppRunner.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UntagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.UntagResource'].post(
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

export function getPostXAmzTargetAppRunnerUpdateServiceKey() {
  return [
    '#X-Amz-Target=AppRunner.UpdateService',
    '/#X-Amz-Target=AppRunner.UpdateService',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerUpdateService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerUpdateServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AppRunner.UpdateService']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AppRunner.UpdateService'].post(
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

export function getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionKey() {
  return [
    '#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
    '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAppRunnerUpdateVpcIngressConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAppRunnerUpdateVpcIngressConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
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
              (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AppRunner.UpdateVpcIngressConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AppRunner.UpdateVpcIngressConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
