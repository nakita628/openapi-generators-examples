import { Elysia } from 'elysia'
import { ArticleModel } from './model'

export const article = new Elysia()
  .get('/article/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idParams,
    response: { 200: ArticleModel.getArticleByArticle_idResponse200 },
    detail: {
      tags: ['Article'],
      summary: 'Get Article Info',
      description:
        'Returns the article related information such as *Title, Subtitle, Tags,  Topics* (assigned by Medium), *Publication, Published date and time,  Clap Count, Voter Count, Word Count, Reading Time, Language, etc…*\n',
      operationId: 'getArticleByArticle_id',
    },
  })
  .get('/article/:article_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idContentParams,
    response: { 200: ArticleModel.getArticleByArticle_idContentResponse200 },
    detail: {
      tags: ['Article'],
      summary: "Get Article's Content",
      description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
      operationId: 'getArticleByArticle_idContent',
    },
  })
  .get('/article/:article_id/fans', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idFansParams,
    response: { 200: ArticleModel.getArticleByArticle_idFansResponse200 },
    detail: {
      tags: ['Article'],
      summary: 'Get Article Fans',
      description:
        'Returns a list of `user_ids` of the people who clapped on the article (a.k.a `voters`).\n',
      operationId: 'getArticleByArticle_idFans',
    },
  })
  .get('/article/:article_id/markdown', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idMarkdownParams,
    response: { 200: ArticleModel.getArticleByArticle_idMarkdownResponse200 },
    detail: {
      tags: ['Article'],
      summary: "Get Article's Markdown",
      description:
        'Returns the markdown of an article/story from Medium, for the corresponding `article_id`\n',
      operationId: 'getArticleByArticle_idMarkdown',
    },
  })
  .get('/article/:article_id/related', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idRelatedParams,
    response: { 200: ArticleModel.getArticleByArticle_idRelatedResponse200 },
    detail: {
      tags: ['Article'],
      summary: 'Get Related Articles',
      description:
        'Returns a list of `article_ids` of the related posts. (Length = 5)\n\n**Note:** If the given article is self-published, related posts will belong to the same author,  else related posts will belong to the publication in which the article is published.\n',
      operationId: 'getArticleByArticle_idRelated',
    },
  })
  .get('/article/:article_id/responses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticleModel.getArticleByArticle_idResponsesParams,
    response: { 200: ArticleModel.getArticleByArticle_idResponsesResponse200 },
    detail: {
      tags: ['Article'],
      summary: 'Get Article Responses',
      description:
        'Returns a list of responses (`response_ids`, same as `article_ids`) for a given article (`article_id`)\nNote: To see the content of the response, use the "Get Article\'s Content" endpoint\n',
      operationId: 'getArticleByArticle_idResponses',
    },
  })
