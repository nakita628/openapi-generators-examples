import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchThingsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceTagResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUntagResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions'] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetEntities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceSearchThings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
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
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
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
                (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
