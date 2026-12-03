import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getTemplatesQueryKey() {
  return ['templates', '/templates'] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesOutputMutationKey() {
  return ['templates', '/templates/output', 'POST'] as const
}

export function getPostTemplatesOutputMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.output.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.output.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.output.post>[0]
      options?: Parameters<typeof client.templates.output.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.output.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesOutput<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.output.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.output.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.output.post>[0]
            options?: Parameters<typeof client.templates.output.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesOutputMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIdQueryKey(
  options: Parameters<typeof client.templates.templateId.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/templateId', keyArgs] as const
}

export function getTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.templateId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.get>>['error'], null>,
>(options: Parameters<typeof client.templates.templateId.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.templateId.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdQueryKey>
  >({
    queryKey: getTemplatesTemplateIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.templateId.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<typeof client.templates.templateId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.templateId.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTemplatesTemplateIdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/templateId', 'PUT'] as const
}

export function getPutTemplatesTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.templateId.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.templateId.put>[0]
      options: Parameters<typeof client.templates.templateId.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.templateId.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.templateId.put>[0]
            options: Parameters<typeof client.templates.templateId.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/templateId', 'DELETE'] as const
}

export function getDeleteTemplatesTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.templates.templateId.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.templates.templateId.delete>[0]
      options: Parameters<typeof client.templates.templateId.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.templateId.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.templateId.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.templates.templateId.delete>[0]
            options: Parameters<typeof client.templates.templateId.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdCopyMutationKey() {
  return ['templates', '/templates/templateId/copy', 'POST'] as const
}

export function getPostTemplatesTemplateIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.copy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.templates.templateId.copy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.templates.templateId.copy.post>[0]
      options: Parameters<typeof client.templates.templateId.copy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.templateId.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdCopy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.copy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.copy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.templates.templateId.copy.post>[0]
            options: Parameters<typeof client.templates.templateId.copy.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdCopyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdEditorMutationKey() {
  return ['templates', '/templates/templateId/editor', 'POST'] as const
}

export function getPostTemplatesTemplateIdEditorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.editor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.templates.templateId.editor.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.templates.templateId.editor.post>[0]
      options: Parameters<typeof client.templates.templateId.editor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.templateId.editor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdEditor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.editor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.editor.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.templateId.editor.post>[0]
            options: Parameters<typeof client.templates.templateId.editor.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdEditorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdOutputMutationKey() {
  return ['templates', '/templates/templateId/output', 'POST'] as const
}

export function getPostTemplatesTemplateIdOutputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.output.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.templates.templateId.output.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.templates.templateId.output.post>[0]
      options: Parameters<typeof client.templates.templateId.output.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.templateId.output.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdOutput<
  TError = Exclude<
    Awaited<ReturnType<typeof client.templates.templateId.output.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.templateId.output.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.templateId.output.post>[0]
            options: Parameters<typeof client.templates.templateId.output.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdOutputMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspacesWorkspaceIdQueryKey(
  options: Parameters<typeof client.workspaces.workspaceId.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/workspaceId', keyArgs] as const
}

export function getWorkspacesWorkspaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>['error'], null>,
>(options: Parameters<typeof client.workspaces.workspaceId.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.workspaceId.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.workspaces.workspaceId.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workspaces.workspaceId.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWorkspacesWorkspaceIdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/workspaceId', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.workspaceId.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.workspaces.workspaceId.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.workspaces.workspaceId.delete>[0]
      options: Parameters<typeof client.workspaces.workspaceId.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.workspaceId.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.workspaceId.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.workspaces.workspaceId.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.workspaces.workspaceId.delete>[0]
            options: Parameters<typeof client.workspaces.workspaceId.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWorkspacesWorkspaceIdMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
