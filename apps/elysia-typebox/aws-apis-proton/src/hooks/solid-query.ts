import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720CancelComponentDeploymentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment'] as const
}

export function getXAmzTargetAwsProton20200720CancelEnvironmentDeploymentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment'] as const
}

export function getXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment'] as const
}

export function getXAmzTargetAwsProton20200720CancelServicePipelineDeploymentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment'] as const
}

export function getXAmzTargetAwsProton20200720CreateComponentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateComponent'] as const
}

export function getXAmzTargetAwsProton20200720CreateEnvironmentKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateEnvironment'] as const
}

export function getXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720CreateEnvironmentTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate'] as const
}

export function getXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720CreateRepositoryKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateRepository'] as const
}

export function getXAmzTargetAwsProton20200720CreateServiceKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateService'] as const
}

export function getXAmzTargetAwsProton20200720CreateServiceInstanceKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateServiceInstance'] as const
}

export function getXAmzTargetAwsProton20200720CreateServiceSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720CreateServiceTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate'] as const
}

export function getXAmzTargetAwsProton20200720CreateServiceTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720CreateTemplateSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720DeleteComponentKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteComponent'] as const
}

export function getXAmzTargetAwsProton20200720DeleteEnvironmentKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteEnvironment'] as const
}

export function getXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720DeleteEnvironmentTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate'] as const
}

export function getXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720DeleteRepositoryKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteRepository'] as const
}

export function getXAmzTargetAwsProton20200720DeleteServiceKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteService'] as const
}

export function getXAmzTargetAwsProton20200720DeleteServiceSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720DeleteServiceTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate'] as const
}

export function getXAmzTargetAwsProton20200720DeleteServiceTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720DeleteTemplateSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720GetAccountSettingsKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetAccountSettings'] as const
}

export function getXAmzTargetAwsProton20200720GetComponentKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetComponent'] as const
}

export function getXAmzTargetAwsProton20200720GetEnvironmentKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetEnvironment'] as const
}

export function getXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720GetEnvironmentTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate'] as const
}

export function getXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720GetRepositoryKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetRepository'] as const
}

export function getXAmzTargetAwsProton20200720GetRepositorySyncStatusKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus'] as const
}

export function getXAmzTargetAwsProton20200720GetResourcesSummaryKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetResourcesSummary'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetService'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceInstanceKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceInstance'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceTemplate'] as const
}

export function getXAmzTargetAwsProton20200720GetServiceTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720GetTemplateSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720GetTemplateSyncStatusKey() {
  return ['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus'] as const
}

export function getXAmzTargetAwsProton20200720ListComponentOutputsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListComponentOutputs'] as const
}

export function getXAmzTargetAwsProton20200720ListComponentProvisionedResourcesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources'] as const
}

export function getXAmzTargetAwsProton20200720ListComponentsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListComponents'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentOutputsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentTemplatesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates'] as const
}

export function getXAmzTargetAwsProton20200720ListEnvironmentsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListEnvironments'] as const
}

export function getXAmzTargetAwsProton20200720ListRepositoriesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListRepositories'] as const
}

export function getXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions'] as const
}

export function getXAmzTargetAwsProton20200720ListServiceInstanceOutputsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs'] as const
}

export function getXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources'] as const
}

export function getXAmzTargetAwsProton20200720ListServiceInstancesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServiceInstances'] as const
}

export function getXAmzTargetAwsProton20200720ListServicePipelineOutputsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs'] as const
}

export function getXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources'] as const
}

export function getXAmzTargetAwsProton20200720ListServiceTemplateVersionsKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions'] as const
}

export function getXAmzTargetAwsProton20200720ListServiceTemplatesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServiceTemplates'] as const
}

export function getXAmzTargetAwsProton20200720ListServicesKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListServices'] as const
}

export function getXAmzTargetAwsProton20200720ListTagsForResourceKey() {
  return ['#X-Amz-Target=AwsProton20200720.ListTagsForResource'] as const
}

export function getXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeKey() {
  return ['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange'] as const
}

export function getXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720TagResourceKey() {
  return ['#X-Amz-Target=AwsProton20200720.TagResource'] as const
}

export function getXAmzTargetAwsProton20200720UntagResourceKey() {
  return ['#X-Amz-Target=AwsProton20200720.UntagResource'] as const
}

export function getXAmzTargetAwsProton20200720UpdateAccountSettingsKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings'] as const
}

export function getXAmzTargetAwsProton20200720UpdateComponentKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateComponent'] as const
}

export function getXAmzTargetAwsProton20200720UpdateEnvironmentKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateEnvironment'] as const
}

export function getXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection'] as const
}

export function getXAmzTargetAwsProton20200720UpdateEnvironmentTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate'] as const
}

export function getXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateService'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceInstanceKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServicePipelineKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceSyncBlockerKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceTemplateKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate'] as const
}

export function getXAmzTargetAwsProton20200720UpdateServiceTemplateVersionKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion'] as const
}

export function getXAmzTargetAwsProton20200720UpdateTemplateSyncConfigKey() {
  return ['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig'] as const
}

export function getPostXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CancelComponentDeploymentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
    '/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CancelComponentDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CancelComponentDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CancelComponentDeployment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CancelComponentDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelComponentDeployment']['post']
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
      getPostXAmzTargetAwsProton20200720CancelComponentDeploymentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CancelEnvironmentDeploymentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment',
    '/#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CancelEnvironmentDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CancelEnvironmentDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CancelEnvironmentDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment']['post']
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
      getPostXAmzTargetAwsProton20200720CancelEnvironmentDeploymentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment',
    '/#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CancelServiceInstanceDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment']['post']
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
      getPostXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CancelServicePipelineDeploymentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment',
    '/#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CancelServicePipelineDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CancelServicePipelineDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CancelServicePipelineDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment']['post']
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
      getPostXAmzTargetAwsProton20200720CancelServicePipelineDeploymentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateComponentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateComponent',
    '/#X-Amz-Target=AwsProton20200720.CreateComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.CreateComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateComponentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateEnvironment',
    '/#X-Amz-Target=AwsProton20200720.CreateEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateEnvironment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironment']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateEnvironmentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate',
    '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateEnvironmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate']['post']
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
      getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateRepositoryMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateRepository',
    '/#X-Amz-Target=AwsProton20200720.CreateRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.CreateRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateRepository']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateRepositoryMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateServiceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateService',
    '/#X-Amz-Target=AwsProton20200720.CreateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.CreateService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateService']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateServiceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateServiceInstanceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateServiceInstance',
    '/#X-Amz-Target=AwsProton20200720.CreateServiceInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateServiceInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateServiceInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateServiceInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateServiceInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateServiceInstanceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateServiceSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateServiceSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateServiceSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateServiceSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720CreateServiceSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateServiceTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateServiceTemplate',
    '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateServiceTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateServiceTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateServiceTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateServiceTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplate']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720CreateServiceTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateServiceTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateServiceTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateServiceTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateServiceTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720CreateServiceTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720CreateTemplateSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720CreateTemplateSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720CreateTemplateSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720CreateTemplateSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720CreateTemplateSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteComponentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteComponent',
    '/#X-Amz-Target=AwsProton20200720.DeleteComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.DeleteComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720DeleteComponentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteEnvironment',
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteEnvironment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironment']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720DeleteEnvironmentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate',
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteRepositoryMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteRepository',
    '/#X-Amz-Target=AwsProton20200720.DeleteRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.DeleteRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteRepository']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720DeleteRepositoryMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteServiceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteService',
    '/#X-Amz-Target=AwsProton20200720.DeleteService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.DeleteService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteService']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720DeleteServiceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteServiceSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteServiceSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteServiceSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteServiceSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteServiceSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteServiceTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate',
    '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteServiceTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteServiceTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteServiceTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720DeleteServiceTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteServiceTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteServiceTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteServiceTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteServiceTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteServiceTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720DeleteTemplateSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720DeleteTemplateSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720DeleteTemplateSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720DeleteTemplateSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720DeleteTemplateSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetAccountSettingsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetAccountSettings',
    '/#X-Amz-Target=AwsProton20200720.GetAccountSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetAccountSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetAccountSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetAccountSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetAccountSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetAccountSettingsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetComponentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetComponent',
    '/#X-Amz-Target=AwsProton20200720.GetComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.GetComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetComponentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetEnvironment',
    '/#X-Amz-Target=AwsProton20200720.GetEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.GetEnvironment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironment']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetEnvironmentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate',
    '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetEnvironmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate']['post']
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
      getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetEnvironmentTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetRepositoryMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetRepository',
    '/#X-Amz-Target=AwsProton20200720.GetRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.GetRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepository']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetRepositoryMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetRepositorySyncStatusMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus',
    '/#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetRepositorySyncStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetRepositorySyncStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetRepositorySyncStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus']['post']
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
      getPostXAmzTargetAwsProton20200720GetRepositorySyncStatusMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetResourcesSummaryMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetResourcesSummary',
    '/#X-Amz-Target=AwsProton20200720.GetResourcesSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetResourcesSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetResourcesSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetResourcesSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetResourcesSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetResourcesSummary']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetResourcesSummaryMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetService',
    '/#X-Amz-Target=AwsProton20200720.GetService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.GetService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetService']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetServiceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceInstanceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceInstance',
    '/#X-Amz-Target=AwsProton20200720.GetServiceInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetServiceInstanceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
    '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceInstanceSyncStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus']['post']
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
      getPostXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
    '/#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceSyncBlockerSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary']['post']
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
      getPostXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetServiceSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceTemplate',
    '/#X-Amz-Target=AwsProton20200720.GetServiceTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplate']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetServiceTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetServiceTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetServiceTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetServiceTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetServiceTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720GetServiceTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetTemplateSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetTemplateSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetTemplateSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetTemplateSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetTemplateSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720GetTemplateSyncStatusMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
    '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720GetTemplateSyncStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720GetTemplateSyncStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720GetTemplateSyncStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720GetTemplateSyncStatusMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListComponentOutputsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListComponentOutputs',
    '/#X-Amz-Target=AwsProton20200720.ListComponentOutputs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListComponentOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListComponentOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListComponentOutputs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListComponentOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentOutputs']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListComponentOutputsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListComponentProvisionedResourcesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
    '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListComponentProvisionedResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListComponentProvisionedResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListComponentProvisionedResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources']['post']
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
      getPostXAmzTargetAwsProton20200720ListComponentProvisionedResourcesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListComponentsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListComponents',
    '/#X-Amz-Target=AwsProton20200720.ListComponents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListComponentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.ListComponents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListComponents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListComponents']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListComponentsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironmentAccountConnections<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections']['post']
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
      getPostXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentOutputsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironmentOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs']['post']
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
      getPostXAmzTargetAwsProton20200720ListEnvironmentOutputsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources']['post']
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
      getPostXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions']['post']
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
      getPostXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentTemplatesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironmentTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates']['post']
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
      getPostXAmzTargetAwsProton20200720ListEnvironmentTemplatesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListEnvironmentsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListEnvironments',
    '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.ListEnvironments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListEnvironments']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListEnvironmentsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListRepositories',
    '/#X-Amz-Target=AwsProton20200720.ListRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.ListRepositories'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositories']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListRepositoriesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
    '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListRepositorySyncDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions']['post']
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
      getPostXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServiceInstanceOutputsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServiceInstanceOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServiceInstanceOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServiceInstanceOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs']['post']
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
      getPostXAmzTargetAwsProton20200720ListServiceInstanceOutputsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources']['post']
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
      getPostXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServiceInstancesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServiceInstances',
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServiceInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServiceInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServiceInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServiceInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceInstances']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListServiceInstancesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServicePipelineOutputsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServicePipelineOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServicePipelineOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServicePipelineOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs']['post']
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
      getPostXAmzTargetAwsProton20200720ListServicePipelineOutputsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources']['post']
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
      getPostXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServiceTemplateVersionsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
    '/#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServiceTemplateVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServiceTemplateVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServiceTemplateVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions']['post']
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
      getPostXAmzTargetAwsProton20200720ListServiceTemplateVersionsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServiceTemplatesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
    '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServiceTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServiceTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListServiceTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServiceTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServiceTemplates']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListServiceTemplatesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListServicesMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListServices',
    '/#X-Amz-Target=AwsProton20200720.ListServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.ListServices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListServices']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListServicesMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.ListTagsForResource',
    '/#X-Amz-Target=AwsProton20200720.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
    '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange']['post']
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
      getPostXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720RejectEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.TagResource',
    '/#X-Amz-Target=AwsProton20200720.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720TagResourceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UntagResource',
    '/#X-Amz-Target=AwsProton20200720.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UntagResourceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateAccountSettingsMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateAccountSettings',
    '/#X-Amz-Target=AwsProton20200720.UpdateAccountSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateAccountSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateAccountSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateAccountSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateAccountSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateAccountSettingsMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateComponentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateComponent',
    '/#X-Amz-Target=AwsProton20200720.UpdateComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.UpdateComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateComponentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateEnvironment',
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateEnvironment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironment']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateEnvironmentMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateService',
    '/#X-Amz-Target=AwsProton20200720.UpdateService',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AwsProton20200720.UpdateService'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateService']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateServiceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceInstanceMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServiceInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServiceInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceInstance']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateServiceInstanceMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServicePipelineMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServicePipeline',
    '/#X-Amz-Target=AwsProton20200720.UpdateServicePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServicePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServicePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServicePipeline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServicePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServicePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateServicePipelineMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceSyncBlockerMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceSyncBlockerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceSyncBlockerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServiceSyncBlocker<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateServiceSyncBlockerMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServiceSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateServiceSyncConfigMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceTemplateMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate',
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServiceTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate']['post']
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
    const mutationDefaults = getPostXAmzTargetAwsProton20200720UpdateServiceTemplateMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateServiceTemplateVersionMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateServiceTemplateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateServiceTemplateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateServiceTemplateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateServiceTemplateVersionMutationOptions<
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

export function getPostXAmzTargetAwsProton20200720UpdateTemplateSyncConfigMutationKey() {
  return [
    '#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
    '/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAwsProton20200720UpdateTemplateSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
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
          (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAwsProton20200720UpdateTemplateSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAwsProton20200720UpdateTemplateSyncConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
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
                (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig']['post']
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
      getPostXAmzTargetAwsProton20200720UpdateTemplateSyncConfigMutationOptions<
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
