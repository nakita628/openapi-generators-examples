import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getVcsV1VCSServiceKey() {
  return ['vcs.v1.VCSService'] as const
}

export function getPostVcsV1VCSServiceGetCommitMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetCommit', 'POST'] as const
}

export function getPostVcsV1VCSServiceGetCommitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGetCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GetCommit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGetCommit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGetCommitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVcsV1VCSServiceGetCommitsMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetCommits', 'POST'] as const
}

export function getPostVcsV1VCSServiceGetCommitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGetCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GetCommits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGetCommits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGetCommitsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVcsV1VCSServiceGetFileMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetFile', 'POST'] as const
}

export function getPostVcsV1VCSServiceGetFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGetFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GetFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGetFile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGetFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVcsV1VCSServiceGithubAppMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubApp', 'POST'] as const
}

export function getPostVcsV1VCSServiceGithubAppMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGithubAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GithubApp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGithubApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGithubAppMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVcsV1VCSServiceGithubLoginMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubLogin', 'POST'] as const
}

export function getPostVcsV1VCSServiceGithubLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGithubLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GithubLogin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGithubLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGithubLoginMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVcsV1VCSServiceGithubRefreshMutationKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubRefresh', 'POST'] as const
}

export function getPostVcsV1VCSServiceGithubRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVcsV1VCSServiceGithubRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vcs.v1.VCSService'].GithubRefresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVcsV1VCSServiceGithubRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVcsV1VCSServiceGithubRefreshMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
