import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetOpsWorks20130218AssignInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.AssignInstance'] as const
}

export function getXAmzTargetOpsWorks20130218AssignVolumeKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.AssignVolume'] as const
}

export function getXAmzTargetOpsWorks20130218AssociateElasticIpKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp'] as const
}

export function getXAmzTargetOpsWorks20130218AttachElasticLoadBalancerKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer'] as const
}

export function getXAmzTargetOpsWorks20130218CloneStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CloneStack'] as const
}

export function getXAmzTargetOpsWorks20130218CreateAppKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateApp'] as const
}

export function getXAmzTargetOpsWorks20130218CreateDeploymentKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateDeployment'] as const
}

export function getXAmzTargetOpsWorks20130218CreateInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateInstance'] as const
}

export function getXAmzTargetOpsWorks20130218CreateLayerKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateLayer'] as const
}

export function getXAmzTargetOpsWorks20130218CreateStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateStack'] as const
}

export function getXAmzTargetOpsWorks20130218CreateUserProfileKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile'] as const
}

export function getXAmzTargetOpsWorks20130218DeleteAppKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeleteApp'] as const
}

export function getXAmzTargetOpsWorks20130218DeleteInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeleteInstance'] as const
}

export function getXAmzTargetOpsWorks20130218DeleteLayerKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeleteLayer'] as const
}

export function getXAmzTargetOpsWorks20130218DeleteStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeleteStack'] as const
}

export function getXAmzTargetOpsWorks20130218DeleteUserProfileKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile'] as const
}

export function getXAmzTargetOpsWorks20130218DeregisterEcsClusterKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster'] as const
}

export function getXAmzTargetOpsWorks20130218DeregisterElasticIpKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp'] as const
}

export function getXAmzTargetOpsWorks20130218DeregisterInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance'] as const
}

export function getXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance'] as const
}

export function getXAmzTargetOpsWorks20130218DeregisterVolumeKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeAgentVersionsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeAppsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeApps'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeCommandsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeCommands'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeDeploymentsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeEcsClustersKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeElasticIpsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeInstancesKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeInstances'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeLayersKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeLayers'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeMyUserProfileKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeOperatingSystemsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems'] as const
}

export function getXAmzTargetOpsWorks20130218DescribePermissionsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribePermissions'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeRaidArraysKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeRdsDbInstancesKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeServiceErrorsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeStackSummaryKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeStacksKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeStacks'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeUserProfilesKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles'] as const
}

export function getXAmzTargetOpsWorks20130218DescribeVolumesKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes'] as const
}

export function getXAmzTargetOpsWorks20130218DetachElasticLoadBalancerKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer'] as const
}

export function getXAmzTargetOpsWorks20130218DisassociateElasticIpKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp'] as const
}

export function getXAmzTargetOpsWorks20130218GetHostnameSuggestionKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion'] as const
}

export function getXAmzTargetOpsWorks20130218GrantAccessKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.GrantAccess'] as const
}

export function getXAmzTargetOpsWorks20130218ListTagsKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.ListTags'] as const
}

export function getXAmzTargetOpsWorks20130218RebootInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RebootInstance'] as const
}

export function getXAmzTargetOpsWorks20130218RegisterEcsClusterKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster'] as const
}

export function getXAmzTargetOpsWorks20130218RegisterElasticIpKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp'] as const
}

export function getXAmzTargetOpsWorks20130218RegisterInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RegisterInstance'] as const
}

export function getXAmzTargetOpsWorks20130218RegisterRdsDbInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance'] as const
}

export function getXAmzTargetOpsWorks20130218RegisterVolumeKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.RegisterVolume'] as const
}

export function getXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling'] as const
}

export function getXAmzTargetOpsWorks20130218SetPermissionKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.SetPermission'] as const
}

export function getXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling'] as const
}

export function getXAmzTargetOpsWorks20130218StartInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.StartInstance'] as const
}

export function getXAmzTargetOpsWorks20130218StartStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.StartStack'] as const
}

export function getXAmzTargetOpsWorks20130218StopInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.StopInstance'] as const
}

export function getXAmzTargetOpsWorks20130218StopStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.StopStack'] as const
}

export function getXAmzTargetOpsWorks20130218TagResourceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.TagResource'] as const
}

export function getXAmzTargetOpsWorks20130218UnassignInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UnassignInstance'] as const
}

export function getXAmzTargetOpsWorks20130218UnassignVolumeKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UnassignVolume'] as const
}

export function getXAmzTargetOpsWorks20130218UntagResourceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UntagResource'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateAppKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateApp'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateElasticIpKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateInstance'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateLayerKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateLayer'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateMyUserProfileKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateRdsDbInstanceKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateStackKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateStack'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateUserProfileKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile'] as const
}

export function getXAmzTargetOpsWorks20130218UpdateVolumeKey() {
  return ['#X-Amz-Target=OpsWorks_20130218.UpdateVolume'] as const
}

export function getPostXAmzTargetOpsWorks20130218AssignInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.AssignInstance',
    '/#X-Amz-Target=OpsWorks_20130218.AssignInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218AssignInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218AssignInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.AssignInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218AssignInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218AssignInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218AssignVolumeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.AssignVolume',
    '/#X-Amz-Target=OpsWorks_20130218.AssignVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218AssignVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218AssignVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.AssignVolume'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218AssignVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssignVolume']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218AssignVolumeMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218AssociateElasticIpMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp',
    '/#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218AssociateElasticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218AssociateElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218AssociateElasticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218AssociateElasticIpMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218AttachElasticLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer',
    '/#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218AttachElasticLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218AttachElasticLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218AttachElasticLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer']['post']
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
      getPostXAmzTargetOpsWorks20130218AttachElasticLoadBalancerMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CloneStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CloneStack',
    '/#X-Amz-Target=OpsWorks_20130218.CloneStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CloneStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CloneStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CloneStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CloneStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CloneStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CloneStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateAppMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateApp',
    '/#X-Amz-Target=OpsWorks_20130218.CreateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CreateApp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateApp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateApp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateAppMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateDeploymentMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateDeployment',
    '/#X-Amz-Target=OpsWorks_20130218.CreateDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CreateDeployment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateDeployment']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateDeploymentMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateInstance',
    '/#X-Amz-Target=OpsWorks_20130218.CreateInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CreateInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateLayerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateLayer',
    '/#X-Amz-Target=OpsWorks_20130218.CreateLayer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateLayerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateLayerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CreateLayer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateLayer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateLayer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateLayerMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateStack',
    '/#X-Amz-Target=OpsWorks_20130218.CreateStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.CreateStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218CreateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.CreateUserProfile',
    '/#X-Amz-Target=OpsWorks_20130218.CreateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218CreateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218CreateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.CreateUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218CreateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.CreateUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218CreateUserProfileMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeleteAppMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeleteApp',
    '/#X-Amz-Target=OpsWorks_20130218.DeleteApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeleteAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeleteAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DeleteApp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeleteApp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteApp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeleteAppMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeleteInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeleteInstance',
    '/#X-Amz-Target=OpsWorks_20130218.DeleteInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeleteInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeleteInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DeleteInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeleteInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeleteInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeleteLayerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeleteLayer',
    '/#X-Amz-Target=OpsWorks_20130218.DeleteLayer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeleteLayerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeleteLayerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DeleteLayer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeleteLayer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteLayer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeleteLayerMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeleteStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeleteStack',
    '/#X-Amz-Target=OpsWorks_20130218.DeleteStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeleteStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeleteStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DeleteStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeleteStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeleteStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeleteUserProfileMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile',
    '/#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeleteUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeleteUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeleteUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeleteUserProfileMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeregisterEcsClusterMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster',
    '/#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeregisterEcsClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeregisterEcsClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeregisterEcsCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeregisterEcsClusterMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeregisterElasticIpMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp',
    '/#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeregisterElasticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeregisterElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeregisterElasticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeregisterElasticIpMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeregisterInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeregisterInstance',
    '/#X-Amz-Target=OpsWorks_20130218.DeregisterInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeregisterInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeregisterInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DeregisterInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeregisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeregisterInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance',
    '/#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeregisterRdsDbInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance']['post']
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
      getPostXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DeregisterVolumeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DeregisterVolume',
    '/#X-Amz-Target=OpsWorks_20130218.DeregisterVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DeregisterVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DeregisterVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DeregisterVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DeregisterVolume']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DeregisterVolumeMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeAgentVersionsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeAgentVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeAgentVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeAgentVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeAgentVersionsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeAppsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeApps',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeApps',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DescribeApps'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeApps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeApps']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeAppsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeCommandsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeCommands',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeCommands',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeCommandsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DescribeCommands'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeCommands<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeCommands']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeCommandsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeDeploymentsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeDeployments',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeDeployments',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeDeployments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeDeployments']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeDeploymentsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeEcsClustersMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeEcsClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeEcsClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeEcsClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeEcsClustersMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeElasticIpsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeElasticIpsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeElasticIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeElasticIps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeElasticIpsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeElasticLoadBalancers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers']['post']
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
      getPostXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeInstancesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeInstances',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeInstances']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeInstancesMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeLayersMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeLayers',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeLayers',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeLayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeLayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DescribeLayers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeLayers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLayers']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeLayersMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling']['post']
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
      getPostXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeMyUserProfileMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeMyUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeMyUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeMyUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeMyUserProfileMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeOperatingSystemsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeOperatingSystemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeOperatingSystemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeOperatingSystems<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems']['post']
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
      getPostXAmzTargetOpsWorks20130218DescribeOperatingSystemsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribePermissionsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribePermissions',
    '/#X-Amz-Target=OpsWorks_20130218.DescribePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribePermissions']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribePermissionsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeRaidArraysMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeRaidArraysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeRaidArraysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeRaidArrays<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeRaidArraysMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeRdsDbInstancesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeRdsDbInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeRdsDbInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeRdsDbInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeRdsDbInstancesMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeServiceErrorsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeServiceErrorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeServiceErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeServiceErrors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeServiceErrorsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeStackProvisioningParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters']['post']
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
      getPostXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeStackSummaryMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeStackSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeStackSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeStackSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeStackSummaryMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeStacksMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeStacks',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeStacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeStacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DescribeStacks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeStacks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeStacks']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeStacksMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling']['post']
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
      getPostXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeUserProfilesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeUserProfilesMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DescribeVolumesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DescribeVolumes',
    '/#X-Amz-Target=OpsWorks_20130218.DescribeVolumes',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DescribeVolumesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DescribeVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DescribeVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DescribeVolumes']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DescribeVolumesMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DetachElasticLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer',
    '/#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DetachElasticLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DetachElasticLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DetachElasticLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer']['post']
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
      getPostXAmzTargetOpsWorks20130218DetachElasticLoadBalancerMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218DisassociateElasticIpMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp',
    '/#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218DisassociateElasticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218DisassociateElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218DisassociateElasticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218DisassociateElasticIpMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218GetHostnameSuggestionMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion',
    '/#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218GetHostnameSuggestionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218GetHostnameSuggestionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218GetHostnameSuggestion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218GetHostnameSuggestionMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218GrantAccessMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.GrantAccess',
    '/#X-Amz-Target=OpsWorks_20130218.GrantAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218GrantAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218GrantAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.GrantAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218GrantAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.GrantAccess']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218GrantAccessMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218ListTagsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.ListTags',
    '/#X-Amz-Target=OpsWorks_20130218.ListTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218ListTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218ListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.ListTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218ListTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.ListTags']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218ListTagsMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RebootInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RebootInstance',
    '/#X-Amz-Target=OpsWorks_20130218.RebootInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RebootInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RebootInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.RebootInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RebootInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RebootInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RebootInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RegisterEcsClusterMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster',
    '/#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RegisterEcsClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RegisterEcsClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RegisterEcsCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RegisterEcsClusterMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RegisterElasticIpMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp',
    '/#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RegisterElasticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RegisterElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RegisterElasticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RegisterElasticIpMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RegisterInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RegisterInstance',
    '/#X-Amz-Target=OpsWorks_20130218.RegisterInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RegisterInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RegisterInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.RegisterInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RegisterInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RegisterInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RegisterRdsDbInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance',
    '/#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RegisterRdsDbInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RegisterRdsDbInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RegisterRdsDbInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RegisterRdsDbInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218RegisterVolumeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.RegisterVolume',
    '/#X-Amz-Target=OpsWorks_20130218.RegisterVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218RegisterVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218RegisterVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.RegisterVolume'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218RegisterVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.RegisterVolume']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218RegisterVolumeMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling',
    '/#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218SetLoadBasedAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling']['post']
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
      getPostXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218SetPermissionMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.SetPermission',
    '/#X-Amz-Target=OpsWorks_20130218.SetPermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218SetPermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218SetPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.SetPermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218SetPermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetPermission']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218SetPermissionMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling',
    '/#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218SetTimeBasedAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling']['post']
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
      getPostXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218StartInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.StartInstance',
    '/#X-Amz-Target=OpsWorks_20130218.StartInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218StartInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218StartInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.StartInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218StartInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StartInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218StartInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218StartStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.StartStack',
    '/#X-Amz-Target=OpsWorks_20130218.StartStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218StartStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218StartStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.StartStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218StartStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StartStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218StartStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218StopInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.StopInstance',
    '/#X-Amz-Target=OpsWorks_20130218.StopInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218StopInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218StopInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.StopInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218StopInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StopInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218StopInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218StopStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.StopStack',
    '/#X-Amz-Target=OpsWorks_20130218.StopStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218StopStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218StopStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.StopStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218StopStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.StopStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218StopStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218TagResourceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.TagResource',
    '/#X-Amz-Target=OpsWorks_20130218.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218TagResourceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UnassignInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UnassignInstance',
    '/#X-Amz-Target=OpsWorks_20130218.UnassignInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UnassignInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UnassignInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UnassignInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UnassignInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UnassignInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UnassignVolumeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UnassignVolume',
    '/#X-Amz-Target=OpsWorks_20130218.UnassignVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UnassignVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UnassignVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UnassignVolume'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UnassignVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UnassignVolume']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UnassignVolumeMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UntagResource',
    '/#X-Amz-Target=OpsWorks_20130218.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UntagResourceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateAppMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateApp',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateApp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateApp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateApp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateAppMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateElasticIpMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateElasticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateElasticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateElasticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateElasticIpMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateInstance',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateLayerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateLayer',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateLayer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateLayerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateLayerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateLayer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateLayer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateLayer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateLayerMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateMyUserProfileMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateMyUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateMyUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateMyUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateMyUserProfileMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateRdsDbInstanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateRdsDbInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateRdsDbInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateRdsDbInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateRdsDbInstanceMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateStackMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateStack',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateStack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateStack']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateStackMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateUserProfileMutationOptions<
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

export function getPostXAmzTargetOpsWorks20130218UpdateVolumeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorks_20130218.UpdateVolume',
    '/#X-Amz-Target=OpsWorks_20130218.UpdateVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorks20130218UpdateVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorks20130218UpdateVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorks_20130218.UpdateVolume'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorks20130218UpdateVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorks_20130218.UpdateVolume']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorks20130218UpdateVolumeMutationOptions<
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
