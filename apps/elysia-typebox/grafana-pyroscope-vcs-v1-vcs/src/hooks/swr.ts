import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVcsV1VCSServiceKey() {
  return ['vcs.v1.VCSService'] as const
}

export function getPostVcsV1VCSServiceGetCommitKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetCommit', 'POST'] as const
}

export function usePostVcsV1VCSServiceGetCommit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGetCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GetCommit.post(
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

export function getPostVcsV1VCSServiceGetCommitsKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetCommits', 'POST'] as const
}

export function usePostVcsV1VCSServiceGetCommits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGetCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetCommits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GetCommits.post(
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

export function getPostVcsV1VCSServiceGetFileKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GetFile', 'POST'] as const
}

export function usePostVcsV1VCSServiceGetFile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGetFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GetFile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GetFile.post(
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

export function getPostVcsV1VCSServiceGithubAppKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubApp', 'POST'] as const
}

export function usePostVcsV1VCSServiceGithubApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGithubAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubApp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GithubApp.post(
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

export function getPostVcsV1VCSServiceGithubLoginKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubLogin', 'POST'] as const
}

export function usePostVcsV1VCSServiceGithubLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGithubLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubLogin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GithubLogin.post(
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

export function getPostVcsV1VCSServiceGithubRefreshKey() {
  return ['vcs.v1.VCSService', '/vcs.v1.VCSService/GithubRefresh', 'POST'] as const
}

export function usePostVcsV1VCSServiceGithubRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[0]
      options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVcsV1VCSServiceGithubRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[0]
        options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[0]
            options: Parameters<(typeof client)['vcs.v1.VCSService']['GithubRefresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vcs.v1.VCSService'].GithubRefresh.post(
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
